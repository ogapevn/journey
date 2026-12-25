export const MAX_TRAVELERS = 20
export const MAX_QUANTITY = 10
const DAY_MS = 86_400_000

export function today() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export function addDays(date, days) {
  const value = new Date(`${date}T12:00:00Z`)
  value.setUTCDate(value.getUTCDate() + days)
  return value.toISOString().slice(0, 10)
}

export function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false
  const parsed = new Date(`${value}T00:00:00Z`)
  return (
    Number.isFinite(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  )
}

export function nightsBetween(start, end) {
  if (!isDate(start) || !isDate(end)) return 0
  return Math.max(0, Math.round((Date.parse(end) - Date.parse(start)) / DAY_MS))
}

export function validateBooking(
  { date, endDate, adults, rooms = 1 },
  category,
  { allowPast = false } = {},
) {
  if (!isDate(date) || (!allowPast && date < today()))
    return 'Please choose today or a future travel date.'
  if (date > '2100-12-31') return 'Please choose a travel date before 2101.'
  if (!Number.isInteger(adults) || adults < 1 || adults > MAX_TRAVELERS)
    return 'Choose between 1 and 20 travelers.'
  if (category === 'hotels') {
    if (!isDate(endDate) || nightsBetween(date, endDate) < 1)
      return 'Check-out must be after check-in.'
    if (nightsBetween(date, endDate) > 30)
      return 'For stays longer than 30 nights, please contact our team.'
    if (!Number.isInteger(rooms) || rooms < 1 || rooms > 10)
      return 'Choose between 1 and 10 rooms.'
  }
  return ''
}

export function bookingTotal(item) {
  const multiplier =
    item.category === 'hotels'
      ? nightsBetween(item.date, item.endDate) * item.rooms
      : item.unit === 'per vehicle'
        ? 1
        : item.adults
  return Math.round(item.price * multiplier * item.quantity)
}

export function formatDate(date, options = {}) {
  if (!isDate(date)) return 'Choose date'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
    ...options,
  }).format(new Date(`${date}T12:00:00Z`))
}

export function normalize(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .trim()
}

export function matchesSearch(product, query) {
  const haystack = normalize(
    `${product.title} ${product.location} ${product.description} ${product.category}`,
  )
  const groups = normalize(query)
    .split(',')
    .map((word) => word.trim())
    .filter(Boolean)
  return (
    !groups.length ||
    groups.some((group) =>
      group.split(/\s+/).every((word) => haystack.includes(word)),
    )
  )
}

function matchesOption(product, option) {
  const text = normalize(
    `${product.title} ${product.location} ${product.description}`,
  )
  const keywords = {
    '5-star luxury': () => product.classification.startsWith('5-star'),
    '4-star upscale': () => product.classification.startsWith('4-star'),
    '3-star comfort': () => product.classification.startsWith('3-star'),
    'Beachfront resort': () => product.classification.includes('resort'),
    'Boutique hotel': () => product.classification.includes('hotel'),
    'Private pool villa': () => text.includes('villa'),
    'Free breakfast': () =>
      text.includes('breakfast') || product.category === 'hotels',
    'Infinity pool': () => /pool|riverfront/.test(text),
    'Private beach': () => /beach|khem/.test(text),
    'Free cancellation': () => true,
    'Under 2,500,000 ₫': () => product.price < 2500000,
    '2,500,000 – 5,000,000 ₫': () =>
      product.price >= 2500000 && product.price < 5000000,
    '5,000,000 – 7,000,000 ₫': () =>
      product.price >= 5000000 && product.price <= 7000000,
    'Under 500,000 ₫': () => product.price < 500000,
    '500,000 – 900,000 ₫': () =>
      product.price >= 500000 && product.price < 900000,
    '900,000 ₫ and above': () => product.price >= 900000,
    'Private car': () => /private/.test(text),
    'Airport transfer': () => /airport/.test(text),
    'Sleeper bus': () => /bus/.test(text),
    Train: () => /train/.test(text),
    'Theme park': () => /theme park/.test(text),
    'Heritage site': () => /heritage/.test(text),
    'Day cruise': () => product.cruiseFormat === 'day',
    '2 days · 1 night': () =>
      product.category === 'cruises' && product.cruiseFormat !== 'day',
    'Kayaking included': () => /kayak/.test(text),
    'Private balcony': () => /balcony|cabin/.test(text),
    'All meals included': () => product.category === 'cruises',
  }
  return keywords[option]
    ? keywords[option]()
    : text.includes(normalize(option))
}

export function filterProducts(
  items,
  query,
  selected,
  groups,
  sort = 'recommended',
) {
  const result = items.filter(
    (product) =>
      matchesSearch(product, query) &&
      groups.every((group) => {
        const active = group.options.filter((option) =>
          selected.includes(option),
        )
        return (
          !active.length ||
          active.some((option) => matchesOption(product, option))
        )
      }),
  )
  if (sort === 'name-asc')
    result.sort((a, b) => a.title.localeCompare(b.title, 'en'))
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price)
  if (sort === 'rating')
    result.sort((a, b) => (b.rating || 0) - (a.rating || 0))
  return result
}

export function isCancellable(order, now = new Date()) {
  return (
    order.status !== 'cancelled' &&
    order.items.every((item) => {
      const noticeDays =
        item.category === 'hotels' ? 2 : item.category === 'cruises' ? 7 : 1
      return (
        isDate(item.date) &&
        Date.parse(`${item.date}T00:00:00+07:00`) - noticeDays * DAY_MS >
          now.getTime()
      )
    })
  )
}
