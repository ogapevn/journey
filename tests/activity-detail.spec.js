import { test, expect } from '@playwright/test'

const route = '/experiences/orchid-classic-cruise'

test('activity detail uses a gallery and separate enquiry column on desktop', async ({
  page,
}, testInfo) => {
  await page.goto(route)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Orchid Classic Cruise — Ha Long & Lan Ha Bay',
  )
  await expect(
    page.locator('.activity-gallery .activity-gallery-tile'),
  ).toHaveCount(3)
  for (const title of [
    'About this activity',
    'Itinerary',
    'Highlights',
    'Full description',
    'Includes',
    'Choose your experience',
    'Meeting point',
    'Important information',
    'You might also like…',
  ]) {
    await expect(
      page.getByRole('heading', { name: title, exact: true }),
    ).toBeVisible()
  }
  const layout = await page.evaluate(() => {
    const gallery = document
      .querySelector('.activity-gallery')
      .getBoundingClientRect()
    const sidebar = document
      .querySelector('.activity-sidebar')
      .getBoundingClientRect()
    return {
      galleryRight: gallery.right,
      galleryY: gallery.y,
      sidebarX: sidebar.x,
      sidebarY: sidebar.y,
    }
  })
  if (testInfo.project.name === 'desktop') {
    expect(layout.sidebarX).toBeGreaterThan(layout.galleryRight)
    expect(Math.abs(layout.sidebarY - layout.galleryY)).toBeLessThan(2)
  } else {
    expect(layout.sidebarY).toBeGreaterThan(layout.galleryY)
    await expect(page.locator('.activity-mobile-bar')).toBeVisible()
  }
  await expect(
    page.getByRole('link', { name: 'Open in Google Maps' }),
  ).toHaveAttribute('href', /^https:\/\/www\.google\.com\/maps\/search\//)
})

test('description, FAQ and gallery controls can be expanded and dismissed', async ({
  page,
}) => {
  await page.goto(route)
  const description = page.getByRole('button', {
    name: 'Read more',
    exact: true,
  })
  await expect(description).toHaveAttribute('aria-expanded', 'false')
  await description.click()
  await expect(
    page.getByRole('button', { name: 'Show less', exact: true }),
  ).toHaveAttribute('aria-expanded', 'true')
  await page
    .getByText('Is the displayed price a final quote?', { exact: true })
    .click()
  await expect(
    page.getByText(
      'Prices are guides for planning. Our team will confirm the services, availability and personalised quote directly with you.',
    ),
  ).toBeVisible()
  await page
    .getByRole('button', { name: 'Show all 5 photos', exact: true })
    .click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'Photo 3', exact: true }).click()
  await expect(page.getByText('3 of 5', { exact: true })).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByText('4 of 5', { exact: true })).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByText('3 of 5', { exact: true })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('detail search and recommendations navigate without a checkout flow', async ({
  page,
}, testInfo) => {
  await page.goto(route)
  if (testInfo.project.name === 'desktop') {
    const search = page.getByRole('search', { name: 'Search experiences' })
    await search.getByLabel('Find places and things to do').fill('Hội An')
    await search.getByRole('button', { name: 'Search', exact: true }).click()
    await expect(page).toHaveURL(/\/search\?q=/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Hội An',
    )
    await page.goto(route)
  }
  await page
    .locator('.activity-related .product-card')
    .first()
    .getByRole('link', { name: 'View details', exact: true })
    .click()
  await expect(page.locator('.activity-detail')).toBeVisible()
  await expect(
    page.getByRole('complementary', { name: 'Trip enquiry' }),
  ).toBeVisible()
  await expect(
    page.locator('a[href="/checkout"], a[href="/cart"]'),
  ).toHaveCount(0)
})
