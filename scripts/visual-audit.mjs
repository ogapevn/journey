import { chromium } from 'playwright'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'

const baseURL = process.env.VISUAL_BASE_URL || 'http://127.0.0.1:5173'
const sourceDirectory = 'stitch_vietjourney_travel_experiences_platform'
const outputDirectory = resolve('visual-audit')
const only = process.argv.slice(2)
const definitions = [
  ['home', 'vietjourney_homepage', '/'],
  ['hotels', 'sell_hotels_search_results', '/hotels'],
  [
    'hotel-detail',
    'sell_hotels_hotel_details',
    '/experiences/intercontinental-danang-sun-peninsula-resort',
  ],
  ['cruises', 'cruise_search_results', '/cruises'],
  [
    'cruise-detail',
    'cruise_cruise_details',
    '/experiences/orchid-classic-cruise',
  ],
  ['transportation', 'transportations_search_results', '/transportation'],
  [
    'transfer-detail',
    'transportations_transportation_details',
    '/experiences/da-nang-airport-hoi-an',
  ],
  ['attractions', 'tickets_of_sightseeing_search_results', '/attractions'],
  [
    'ticket-detail',
    'tickets_of_sightseeing_ticket_details',
    '/experiences/sun-world-ba-na-hills',
  ],
]
const selectors = {
  brand: [
    'header a span[data-design-text-token]',
    '.site-header .brand > span',
  ],
  header: ['header', '.site-header'],
  title: ['h1', 'h1'],
  sectionHeading: ['main h2', 'main h2'],
  card: ['main article', '.product-card, .room-card, .option-card'],
  cardTitle: [
    'main article h3',
    '.product-card h3, .room-card h3, .option-card h3',
  ],
  cardImage: ['main article img', '.product-card img, .room-card img'],
  footer: ['footer', '.site-footer'],
  footerLink: ['footer a[href="#help-center"]', '.site-footer a[href="/help"]'],
  main: ['main', 'main'],
  hero: ['main > section:first-child', '.hero'],
  heroSearch: ['form[role="search"]', '.hero-search'],
  homeBooking: ['section[aria-label="Booking categories"]', '.home-booking'],
  homeBookingForm: [
    'section[aria-label="Booking categories"] > div:last-child',
    '.home-booking .category-search',
  ],
}
const properties = [
  'fontFamily',
  'fontSize',
  'fontWeight',
  'lineHeight',
  'letterSpacing',
  'color',
  'backgroundColor',
  'borderColor',
  'borderRadius',
  'boxShadow',
  'padding',
  'margin',
  'gap',
  'objectFit',
  'objectPosition',
]

async function inspect(page, source) {
  return page.evaluate(
    ({ selectors, properties, source }) => {
      const result = {}
      for (const [name, pair] of Object.entries(selectors)) {
        const elements = [
          ...document.querySelectorAll(pair[source ? 0 : 1]),
        ].filter((element) => element.getBoundingClientRect().height > 0)
        result[name] = elements
          .slice(0, name === 'sectionHeading' ? 6 : 1)
          .map((element) => {
            const style = getComputedStyle(element)
            const rect = element.getBoundingClientRect()
            return {
              text: element.textContent
                .trim()
                .replace(/\s+/g, ' ')
                .slice(0, 140),
              rect: Object.fromEntries(
                ['x', 'y', 'width', 'height'].map((key) => [
                  key,
                  Math.round(rect[key] * 100) / 100,
                ]),
              ),
              style: Object.fromEntries(
                properties.map((property) => [property, style[property]]),
              ),
            }
          })
      }
      result.textNodes = [...document.querySelectorAll('body *')]
        .filter(
          (element) =>
            element.getBoundingClientRect().height > 0 &&
            !element.closest('[aria-hidden="true"]') &&
            [...element.childNodes].some(
              (node) =>
                node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
            ),
        )
        .map((element) => {
          const style = getComputedStyle(element)
          const rect = element.getBoundingClientRect()
          return {
            text: (/^H[1-6]$/.test(element.tagName)
              ? element.innerText
              : [...element.childNodes]
                  .filter((node) => node.nodeType === Node.TEXT_NODE)
                  .map((node) => node.textContent)
                  .join(' ')
            )
              .trim()
              .replace(/\s+/g, ' '),
            x: rect.x,
            y: rect.y,
            style: Object.fromEntries(
              [
                'fontFamily',
                'fontSize',
                'fontWeight',
                'lineHeight',
                'letterSpacing',
                'color',
              ].map((property) => [property, style[property]]),
            ),
          }
        })
      result.fontsLoaded = [...document.fonts].map((font) => ({
        family: font.family,
        status: font.status,
        weight: font.weight,
      }))
      return result
    },
    { selectors, properties, source },
  )
}
async function ready(page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      [...document.images].map((image) => {
        image.loading = 'eager'
        return image.decode().catch(() => {})
      }),
    )
  })
}
function compare(reference, actual) {
  const width = Math.max(reference.width, actual.width)
  const height = Math.max(reference.height, actual.height)
  const pad = (input) => {
    const output = new PNG({ width, height })
    output.data.fill(255)
    PNG.bitblt(input, output, 0, 0, input.width, input.height, 0, 0)
    return output
  }
  const expected = pad(reference)
  const received = pad(actual)
  const difference = new PNG({ width, height })
  const pixels = pixelmatch(
    expected.data,
    received.data,
    difference.data,
    width,
    height,
    { threshold: 0.1, includeAA: false },
  )
  return {
    width,
    height,
    pixels,
    difference,
    percent: Number(((pixels / (width * height)) * 100).toFixed(3)),
  }
}
await mkdir(outputDirectory, { recursive: true })
const browser = await chromium.launch()
const results = []
try {
  const context = await browser.newContext({
    deviceScaleFactor: 1,
    viewport: { width: 1440, height: 1000 },
  })
  for (const [name, folder, route] of definitions) {
    if (only.length && !only.includes(name)) continue
    for (const mode of ['desktop', 'mobile']) {
      const width = mode === 'mobile' ? 390 : name === 'home' ? 1440 : 1280
      const original = PNG.sync.read(
        await readFile(
          resolve(sourceDirectory, `${folder}_${mode}`, 'screen.png'),
        ),
      )
      const page = await context.newPage()
      await page.setViewportSize({
        width,
        height: mode === 'mobile' ? 884 : 1024,
      })
      await page.goto(
        `${baseURL}/${sourceDirectory}/${folder}_${mode}/code.html`,
      )
      await page.waitForFunction(
        () =>
          document.querySelector('style')?.textContent &&
          getComputedStyle(document.body).fontFamily.includes('Instrument'),
        { timeout: 20000 },
      )
      await ready(page)
      const referenceStyles = await inspect(page, true)
      const renderedReference = await page.screenshot({
        path: `${outputDirectory}/${mode}-${name}-reference-render.png`,
        fullPage: true,
        animations: 'disabled',
      })
      await page.goto(`${baseURL}${route}`)
      await ready(page)
      const actualStyles = await inspect(page, false)
      const actualBuffer = await page.screenshot({
        path: `${outputDirectory}/${mode}-${name}-actual.png`,
        fullPage: true,
        animations: 'disabled',
      })
      const difference = compare(original, PNG.sync.read(actualBuffer))
      await writeFile(
        `${outputDirectory}/${mode}-${name}-diff.png`,
        PNG.sync.write(difference.difference),
      )
      const sourceDifference = compare(
        original,
        PNG.sync.read(renderedReference),
      )
      const runtimeDifference = compare(
        PNG.sync.read(renderedReference),
        PNG.sync.read(actualBuffer),
      )
      const styleDifferences = []
      for (const key of Object.keys(selectors)) {
        const expected = referenceStyles[key]?.[0]
        const received = actualStyles[key]?.[0]
        if (!expected || !received) continue
        for (const property of properties)
          if (expected.style[property] !== received.style[property])
            styleDifferences.push({
              element: key,
              property,
              expected: expected.style[property],
              actual: received.style[property],
            })
      }
      const textStyleDifferences = []
      let matchedTextCount = 0
      for (const expected of referenceStyles.textNodes) {
        const candidates = actualStyles.textNodes.filter(
          (node) => node.text === expected.text,
        )
        if (!candidates.length) continue
        matchedTextCount += 1
        const received = candidates.sort(
          (a, b) =>
            Math.abs(a.y - expected.y) +
            Math.abs(a.x - expected.x) -
            Math.abs(b.y - expected.y) -
            Math.abs(b.x - expected.x),
        )[0]
        for (const property of Object.keys(expected.style))
          if (expected.style[property] !== received.style[property])
            textStyleDifferences.push({
              text: expected.text,
              property,
              expected: expected.style[property],
              actual: received.style[property],
            })
      }
      const entry = {
        name,
        mode,
        width,
        referenceSize: [original.width, original.height],
        actualSize: [difference.width, PNG.sync.read(actualBuffer).height],
        differencePercent: difference.percent,
        sourceRenderDifferencePercent: sourceDifference.percent,
        runtimeDifferencePercent: runtimeDifference.percent,
        styleDifferences,
        textStyleDifferences,
        matchedTextCount,
        referenceStyles,
        actualStyles,
      }
      results.push(entry)
      console.log(
        `${mode.padEnd(7)} ${name.padEnd(16)} mismatch ${difference.percent}% · reference ${original.height}px / actual ${entry.actualSize[1]}px · ${styleDifferences.length} style differences · source render ${sourceDifference.percent}%`,
      )
      await page.close()
    }
  }
  await writeFile(
    `${outputDirectory}/report.json`,
    JSON.stringify(results, null, 2) + '\n',
  )
  const matchedTextCount = results.reduce(
    (sum, entry) => sum + entry.matchedTextCount,
    0,
  )
  const textDifferences = results.reduce(
    (sum, entry) => sum + entry.textStyleDifferences.length,
    0,
  )
  const matchingHeights = results.filter(
    (entry) => entry.referenceSize[1] === entry.actualSize[1],
  ).length
  const rows = results.map(
    (entry) =>
      `| ${entry.name} | ${entry.mode} | ${entry.referenceSize[1]} / ${entry.actualSize[1]} | ${entry.differencePercent}% | ${entry.sourceRenderDifferencePercent}% | ${entry.runtimeDifferencePercent}% | [Ảnh](${entry.mode}-${entry.name}-actual.png) · [Diff](${entry.mode}-${entry.name}-diff.png) |`,
  )
  await writeFile(
    `${outputDirectory}/SUMMARY.md`,
    [
      '# Kết quả đối chiếu giao diện',
      '',
      `Thời điểm: ${new Date().toISOString()}. Kiểm tra ${results.length} màn.`,
      '',
      `${matchingHeights}/${results.length} màn trùng chiều cao toàn trang. Đối chiếu ${matchedTextCount} mẫu chữ có nội dung khớp; còn ${textDifferences} khác biệt về font family, cỡ chữ, độ đậm, chiều cao dòng, giãn chữ và màu. Các mẫu chữ này không đại diện cho mọi phần tử giao diện.`,
      '',
      '| Màn | Thiết bị | Cao mẫu / app (px) | Lệch với PNG gốc | HTML gốc render lại | Lệch với HTML render lại | Ảnh đối chiếu |',
      '| --- | --- | --- | --- | --- | --- | --- |',
      ...rows,
      '',
      'Không che vùng dữ liệu động. Ngày hợp lệ, số lượng giỏ hàng, số kết quả, số ảnh và lựa chọn có thể khác dữ liệu tĩnh. HTML gốc render lại cũng khác PNG gốc; các tỷ lệ pixel không chứng minh giao diện đã giống 100%. Xem README.md và report.json để biết phương pháp và số đo chi tiết.',
      '',
    ].join('\n'),
  )
} finally {
  await browser.close()
}
