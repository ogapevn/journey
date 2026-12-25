import { test, expect } from '@playwright/test'
import {
  featuredTours,
  homeDestinations,
  homeServices,
} from '../src/data/home.js'

test('all reference destinations and featured tours open their matching pages', async ({
  page,
}) => {
  await page.goto('/')
  const destinations = await page
    .locator('.home-destination-card')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')))
  expect(destinations).toEqual(
    homeDestinations.map(({ slug }) => `/destinations/${slug}`),
  )
  for (const tour of featuredTours) {
    await page.goto(`/experiences/${tour.id}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(tour.title)
    await expect(page.locator('.inquiry-panel')).toBeVisible()
    await expect(page.locator('.selected-option-name')).toHaveText(tour.title)
    expect(await page.locator('body').textContent()).not.toMatch(
      /\b(?:prices?|pricing|currency|VND|USD|EUR|discount|quote)\b|[₫$€]/i,
    )
  }
  for (const name of ['ninh-binh', 'hue', 'ho-chi-minh-city']) {
    await page.goto(`/destinations/${name}`)
    await expect(page.locator('.destination-hero')).toBeVisible()
    await expect(page.locator('.product-card').first()).toBeVisible()
  }
})

test('service cards open the matching catalogue and interests show relevant tours', async ({
  page,
}) => {
  const titles = ['Transfers', 'Stays', 'Attractions', 'Cruises', 'Tours']
  for (const [index, service] of homeServices.entries()) {
    await page.goto('/')
    const cards = page.locator('.home-service-card')
    await expect(cards).toHaveCount(5)
    await expect(cards.nth(index).locator('h3')).toHaveText(service.title)
    await cards.nth(index).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      titles[index],
    )
    await expect(page.locator('.product-card').first()).toBeVisible()
  }
  await page.goto('/')
  await page.getByRole('link', { name: 'Food & Drink', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Food & Drink tours',
  )
  await expect(page.locator('.product-card')).toHaveCount(1)
  await expect(page.locator('.product-card h3')).toContainText('Street Food')
})

test('search within Tours keeps the tour collection', async ({ page }) => {
  await page.goto('/search?collection=tours')
  await page
    .getByLabel('Find places and things to do', { exact: true })
    .fill('Hanoi')
  await page
    .getByRole('button', { name: 'Explore experiences', exact: true })
    .click()
  await expect(page).toHaveURL(/collection=tours&q=Hanoi/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tours')
  await expect(page.locator('.product-card')).toHaveCount(2)
  await expect(page.locator('.product-card h3').first()).toContainText(
    'Ha Long Bay',
  )
  await expect(page.locator('.product-card h3').nth(1)).toContainText(
    'Street Food',
  )
})

test('search carries date and group preferences through to the WhatsApp enquiry', async ({
  page,
}) => {
  await page.goto('/')
  await page
    .getByLabel('Find places and things to do', { exact: true })
    .fill('Ninh Binh')
  await page.getByRole('button', { name: 'Choose dates', exact: true }).click()
  await page
    .getByLabel('Preferred travel date', { exact: true })
    .fill('2030-02-20')
  await page.getByRole('button', { name: 'Done', exact: true }).click()
  await page.getByRole('button', { name: 'Travelers', exact: true }).click()
  await page
    .getByRole('button', { name: 'More travelers', exact: true })
    .click()
  await page.getByRole('button', { name: 'Done', exact: true }).click()
  await page.getByRole('button', { name: 'Search', exact: true }).click()
  await expect(page).toHaveURL(/date=2030-02-20&adults=3/)
  await page
    .locator('.product-card')
    .first()
    .getByRole('link', { name: 'View details', exact: true })
    .click()
  const enquiry = page.locator('.inquiry-panel')
  await expect(enquiry.getByLabel('Preferred date')).toHaveValue('2030-02-20')
  await expect(enquiry.getByLabel('Travelers', { exact: true })).toHaveValue(
    '3',
  )
  const url = new URL(
    await enquiry
      .getByRole('link', { name: 'WhatsApp', exact: true })
      .getAttribute('href'),
  )
  expect(url.searchParams.get('text')).toContain('Preferred date: 2030-02-20')
  expect(url.searchParams.get('text')).toContain('Travelers: 3')
})

test('adventure tiles prefill the contact request and invalid preferences use safe defaults', async ({
  page,
}) => {
  await page.goto('/')
  await page.locator('.home-adventure-card').nth(1).click()
  await expect(
    page.getByLabel('Destination or experience', { exact: true }),
  ).toHaveValue('Phong Nha Cave Exploration')
  await page.goto('/contact?date=2030-02-31&adults=999&destination=Sa%20Pa')
  await expect(page.getByLabel('Preferred date')).toHaveValue('')
  await expect(page.getByLabel('Travelers', { exact: true })).toHaveValue('2')
  await expect(
    page.getByLabel('Destination or experience', { exact: true }),
  ).toHaveValue('Sa Pa')
})

test('old pricing links use informational filters and sorting', async ({
  page,
}, testInfo) => {
  await page.goto(
    '/hotels?sort=price-desc&filter=Under+2%2C500%2C000+%E2%82%AB',
  )
  await expect(
    page.getByRole('combobox', { name: 'Sort results' }),
  ).toHaveValue('recommended')
  await expect(page.locator('.filter-chip')).toHaveCount(0)
  const titles = await page.locator('.product-card h3').allTextContents()
  expect(titles.length).toBeGreaterThan(1)
  if (testInfo.project.name === 'mobile')
    await page.getByRole('button', { name: /^Filters/ }).click()
  expect(await page.locator('body').textContent()).not.toMatch(
    /\b(?:prices?|pricing|currency|VND|USD|EUR|discount|quote|budget)\b|[₫$€]/i,
  )
})
