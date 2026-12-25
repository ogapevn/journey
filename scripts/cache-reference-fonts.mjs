import { chromium } from 'playwright'
import { writeFile } from 'node:fs/promises'
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  const responses = []
  page.on('response', (r) => {
    if (r.url().startsWith('https://fonts.googleapis.com/css2?'))
      responses.push(r)
  })
  await page.goto(
    'http://127.0.0.1:5173/stitch_vietjourney_travel_experiences_platform/vietjourney_homepage_desktop/code.html',
  )
  await page.evaluate(() => document.fonts.ready)
  let css =
    '/* Exact font responses used by Chromium to render the original Stitch HTML. */\n'
  const files = new Map()
  for (const response of responses) {
    if (response.url().includes('Spline')) continue
    let sheet = await response.text()
    for (const url of [
      ...sheet.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g),
    ].map((m) => m[1])) {
      const file = `reference-${new URL(url).pathname.split('/').pop()}`
      if (!files.has(file)) {
        const font = await page.request.get(url)
        if (!font.ok()) throw new Error(`Failed to fetch ${url}`)
        await writeFile(`public/fonts/${file}`, await font.body())
        files.set(file, true)
      }
      sheet = sheet.replaceAll(url, `/fonts/${file}`)
    }
    css += sheet + '\n'
  }
  await writeFile(
    'src/styles/fonts.css',
    css +
      `\n.material-symbols-outlined { font-family: 'Material Symbols Outlined'; font-weight: 400; font-style: normal; line-height: 1 !important; letter-spacing: normal; text-transform: none; display: inline-block; white-space: nowrap; word-wrap: normal; direction: ltr; font-feature-settings: 'liga'; -webkit-font-smoothing: antialiased; box-sizing: content-box; overflow: hidden; vertical-align: middle; flex-shrink: 0; }\n`,
  )
  console.log('Cached', files.size, 'reference font files.')
} finally {
  await browser.close()
}
