import { test, expect } from '@playwright/test'

const cruise = '/experiences/orchid-classic-cruise'
const hotel = '/experiences/intercontinental-danang-sun-peninsula-resort'

async function expectContactLinks(scope) {
  await expect(
    scope.getByRole('link', { name: 'WhatsApp', exact: true }),
  ).toHaveAttribute('href', /^https:\/\/wa\.me\/84785258949\?text=/)
  await expect(
    scope.getByRole('link', { name: 'Zalo', exact: true }),
  ).toHaveAttribute('href', 'https://zalo.me/0785258949')
  await expect(
    scope.getByRole('button', { name: 'Messenger', exact: true }),
  ).toBeDisabled()
}

test('home introduces travel ideas and provides real contact destinations', async ({
  page,
}, testInfo) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Experiences worth traveling for',
  )
  await expect(page.locator('.home-destination-card')).toHaveCount(8)
  await expect(page.locator('.home-service-card')).toHaveCount(5)
  await expectContactLinks(
    page.locator(
      testInfo.project.name === 'mobile'
        ? '.footer-contact-mobile'
        : '.home-footer .footer-grid',
    ),
  )
  await expect(
    page.locator('header').getByRole('link', { name: 'Call 0785 258 949' }),
  ).toHaveAttribute('href', 'tel:+84785258949')
  await expect(
    page.getByRole('link', { name: /Cart,|Your profile|Proceed to checkout/ }),
  ).toHaveCount(0)
  await page.locator('.home-service-card').first().click()
  await page
    .locator('.product-card')
    .first()
    .getByRole('link', { name: 'View details', exact: true })
    .click()
  await expect(page.locator('.inquiry-panel')).toBeVisible()
  await page
    .locator('header')
    .getByRole('link', { name: /Plan your trip|Contact/ })
    .click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Your Vietnam trip starts with a conversation.',
  )
})

test('destination search, filtering and sorting still work without a booking form', async ({
  page,
}, testInfo) => {
  await page.goto('/')
  await page
    .getByLabel('Find places and things to do', { exact: true })
    .first()
    .fill('Đà Nẵng')
  await page.getByRole('button', { name: 'Search', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Đà Nẵng')
  await expect(page.locator('.product-card').first()).toBeVisible()
  await page.goto('/hotels')
  if (testInfo.project.name === 'mobile')
    await page.getByRole('button', { name: /^Filters/ }).click()
  const filters =
    testInfo.project.name === 'mobile'
      ? page.getByRole('dialog')
      : page.locator('.filter-sidebar')
  await filters
    .getByRole('checkbox', { name: 'Boutique hotel', exact: true })
    .check()
  if (testInfo.project.name === 'mobile')
    await page.getByRole('button', { name: 'Show 1 results' }).click()
  await expect(page.locator('.product-card')).toHaveCount(1)
  await expect(page.locator('.product-card h3')).toContainText('La Siesta')
  await page.getByRole('button', { name: 'Clear all', exact: true }).click()
  await page
    .getByRole('combobox', { name: 'Sort results' })
    .selectOption('name-asc')
  await page.reload()
  await expect(
    page.getByRole('combobox', { name: 'Sort results' }),
  ).toHaveValue('name-asc')
  await expect(page.locator('.product-card h3').first()).toContainText(
    'Anantara',
  )
  await page.goto('/search?q=no-such-destination-xyz')
  await expect(
    page.getByText('A new adventure is still out there'),
  ).toBeVisible()
})

test('saved ideas survive reload without requiring an account', async ({
  page,
}) => {
  await page.goto('/search?collection=tours')
  await page
    .locator('.product-card')
    .first()
    .getByRole('button', { name: /^Save .* to wishlist$/ })
    .click()
  await page
    .getByRole('link', { name: 'Wishlist, 1 saved experiences' })
    .click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Your saved trip ideas',
  )
  await expect(page.locator('.product-card')).toHaveCount(1)
  await page.reload()
  await expect(page.locator('.product-card')).toHaveCount(1)
  await page
    .locator('.product-card')
    .getByRole('button', { name: /^Remove .* from wishlist$/ })
    .click()
  await expect(
    page.getByText('Your next journey starts with an idea'),
  ).toBeVisible()
})

test('an enquiry contains the exact selected option, dates, group and page link', async ({
  page,
}) => {
  await page.goto(cruise)
  await page
    .locator('.option-card')
    .nth(1)
    .getByRole('button', { name: 'Ask about this option', exact: true })
    .click()
  const enquiry = page.getByRole('complementary', { name: 'Trip enquiry' })
  await expect(enquiry.locator('.selected-option-name')).toContainText(
    'Executive Suite with Jacuzzi',
  )
  await enquiry.getByLabel('Preferred date').fill('2030-01-20')
  await enquiry.getByLabel('Travelers', { exact: true }).fill('4')
  await enquiry.getByText('Add a message', { exact: true }).click()
  await enquiry
    .getByLabel('Your wishes')
    .fill('Two children, a quiet cabin & vegetarian meals.')
  const href = await enquiry
    .getByRole('link', { name: 'WhatsApp', exact: true })
    .getAttribute('href')
  const url = new URL(href)
  expect(url.pathname).toBe('/84785258949')
  const message = url.searchParams.get('text')
  expect(message).toContain('Orchid')
  expect(message).toContain('Option: Executive Suite with Jacuzzi')
  expect(message).toContain('Preferred date: 2030-01-20')
  expect(message).toContain('Travelers: 4')
  expect(message).toContain('Two children, a quiet cabin & vegetarian meals.')
  expect(message).toContain(cruise)
  await expectContactLinks(enquiry)
  await expect(
    page.getByRole('button', {
      name: /Add to cart|Check availability|Reserve room/,
    }),
  ).toHaveCount(0)
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('gallery, cruise formats and room enquiries remain usable', async ({
  page,
}) => {
  await page.goto(cruise)
  await page
    .getByRole('button', { name: 'Day Cruise (6h)', exact: true })
    .click()
  await expect(
    page.getByRole('button', { name: 'Day Cruise (6h)', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.selected-option-name')).toContainText(
    'Day Cruise',
  )
  await page.locator('.gallery-tile-0').click()
  await page.getByRole('button', { name: 'Next photo' }).click()
  await expect(page.getByText('2 of 5', { exact: true })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.goto(hotel)
  await page
    .locator('.room-card')
    .nth(1)
    .getByRole('button', { name: 'Ask about this room' })
    .click()
  await expect(page.locator('.selected-option-name')).toContainText(
    'Son Tra Terrace Suite',
  )
})

test('custom trip enquiries and copy fallback do not pretend to send a website form', async ({
  page,
}) => {
  await page.goto('/contact')
  const enquiry = page.locator('.inquiry-panel')
  await enquiry.getByLabel('Destination or experience').fill('Hội An & Huế')
  await enquiry.getByLabel('Your wishes').fill('A relaxed five-day itinerary.')
  const message = new URL(
    await enquiry
      .getByRole('link', { name: 'WhatsApp', exact: true })
      .getAttribute('href'),
  ).searchParams.get('text')
  expect(message).toContain('Hội An & Huế')
  expect(message).toContain('A relaxed five-day itinerary.')
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: () => Promise.reject(new Error('Clipboard unavailable')),
      },
    }),
  )
  await enquiry.getByRole('button', { name: 'Copy trip details' }).click()
  await expect(
    enquiry.getByLabel('Copy this message into your chat'),
  ).toHaveValue(message)
  await enquiry.getByLabel('Destination or experience').press('Enter')
  await expect(page).toHaveURL(/\/contact$/)
  await expect(page.getByText('Your demo request is ready')).toHaveCount(0)
})

test('previous booking routes lead to contact and public pages have no checkout links', async ({
  page,
}) => {
  for (const path of [
    '/cart',
    '/checkout',
    '/account',
    '/bookings',
    '/booking/old-demo',
  ]) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Your Vietnam trip starts with a conversation.',
    )
    await expect(
      page.getByRole('button', { name: 'Confirm demo booking' }),
    ).toHaveCount(0)
  }
  await page.goto('/help')
  await page.getByLabel('Search help topics').fill('account')
  await page.getByText('Do I need an account?', { exact: true }).click()
  await expect(page.getByText(/No account is needed/)).toBeVisible()
})

test('public routes render with complete images and no runtime errors or overflow', async ({
  page,
}, testInfo) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  const paths = [
    '/',
    '/hotels',
    '/cruises',
    '/transportation',
    '/attractions',
    hotel,
    cruise,
    '/experiences/da-nang-airport-hoi-an',
    '/experiences/sun-world-ba-na-hills',
    '/experiences/la-siesta-classic-ma-may',
    '/destinations',
    '/destinations/hanoi',
    '/help',
    '/contact',
    '/about',
    '/terms',
    '/privacy',
  ]
  for (const path of paths) {
    await page.goto(path)
    await expect(page.locator('main')).toBeVisible()
    expect(await page.locator('body').textContent(), path).not.toMatch(
      /\b(?:prices?|pricing|currency|VND|USD|EUR|discount|quote)\b|[₫$€]/i,
    )
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(
        [...document.images].map((image) => {
          image.loading = 'eager'
          return image.decode().catch(() => {})
        }),
      )
    })
    expect(
      await page
        .locator('img')
        .evaluateAll((images) =>
          images.every((image) => image.naturalWidth > 0),
        ),
      path,
    ).toBe(true)
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth + 1,
      ),
      `${path} overflows on ${testInfo.project.name}`,
    ).toBe(false)
    await expect(
      page.locator(
        'a[href="/cart"], a[href="/checkout"], a[href="/account"], a[href="/bookings"]',
      ),
    ).toHaveCount(0)
    if (['/', cruise, '/contact'].includes(path))
      await page.screenshot({
        path: `test-results/screens/${testInfo.project.name}-${path === '/' ? 'home' : path === cruise ? 'cruise' : 'contact'}-activity.png`,
        fullPage: true,
      })
  }
  expect(errors).toEqual([])
})

test('small phones and tablets keep the contact controls within the viewport', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Run the viewport sweep once.')
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 })
    for (const path of ['/', '/hotels', hotel, cruise, '/contact']) {
      await page.goto(path)
      await page.evaluate(() => document.fonts.ready)
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1,
        ),
        `${path} overflows at ${width}px`,
      ).toBe(false)
    }
  }
})
