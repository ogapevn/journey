import test from 'node:test'
import assert from 'node:assert/strict'
import {
  addDays,
  bookingTotal,
  filterProducts,
  isDate,
  isCancellable,
  matchesSearch,
  nightsBetween,
  today,
  validateBooking,
} from '../src/lib/booking.js'

test('calendar validation rejects nonexistent dates and handles leap years', () => {
  assert.equal(isDate('2028-02-29'), true)
  assert.equal(isDate('2027-02-29'), false)
  assert.equal(isDate('2026-02-30'), false)
  assert.equal(isDate('bad-input'), false)
  assert.equal(nightsBetween('2028-02-28', '2028-03-01'), 2)
  assert.equal(nightsBetween('2026-03-04', '2026-03-01'), 0)
})

test('cancellation respects provider notice periods in Vietnam time', () => {
  const order = {
    status: 'confirmed',
    items: [{ date: '2027-01-10', category: 'hotels' }],
  }
  assert.equal(
    isCancellable(order, new Date('2027-01-07T00:00:00+07:00')),
    true,
  )
  assert.equal(
    isCancellable(order, new Date('2027-01-08T01:00:00+07:00')),
    false,
  )
  assert.equal(
    isCancellable(
      { ...order, status: 'cancelled' },
      new Date('2027-01-01T00:00:00Z'),
    ),
    false,
  )
  assert.equal(
    isCancellable(
      { ...order, items: [{ date: '2027-01-10', category: 'cruises' }] },
      new Date('2027-01-04T00:00:00+07:00'),
    ),
    false,
  )
})

test('booking dates, guest limits, and hotel check-out are validated', () => {
  const date = addDays(today(), 14)
  const endDate = addDays(date, 3)
  assert.equal(
    validateBooking({ date, endDate, adults: 2, rooms: 1 }, 'hotels'),
    '',
  )
  assert.match(
    validateBooking({ date: '2020-01-01', adults: 2 }, 'attractions'),
    /future/,
  )
  assert.match(
    validateBooking({ date, endDate: date, adults: 2 }, 'hotels'),
    /after/,
  )
  assert.match(
    validateBooking({ date, endDate: addDays(date, 31), adults: 2 }, 'hotels'),
    /30 nights/,
  )
  assert.match(validateBooking({ date, adults: 0 }, 'attractions'), /travelers/)
  assert.match(
    validateBooking({ date, adults: 1.5 }, 'attractions'),
    /travelers/,
  )
  assert.match(
    validateBooking({ date, endDate, adults: 2, rooms: 11 }, 'hotels'),
    /rooms/,
  )
})

test('totals use nights and rooms, travelers, or vehicles correctly', () => {
  const base = {
    date: '2027-01-03',
    endDate: '2027-01-06',
    adults: 3,
    rooms: 2,
    price: 350000,
    quantity: 2,
  }
  assert.equal(
    bookingTotal({ ...base, category: 'hotels', unit: 'per room / night' }),
    4200000,
  )
  assert.equal(
    bookingTotal({ ...base, category: 'attractions', unit: 'per person' }),
    2100000,
  )
  assert.equal(
    bookingTotal({ ...base, category: 'transportation', unit: 'per vehicle' }),
    700000,
  )
  assert.equal(
    bookingTotal({ ...base, category: 'transportation', unit: 'per person' }),
    2100000,
  )
})

test('search accepts Vietnamese diacritics and alternative destinations', () => {
  const product = {
    title: 'Da Nang Airport → Hoi An',
    location: 'Da Nang',
    description: 'Private transfer',
    category: 'transportation',
  }
  assert.equal(matchesSearch(product, 'Đà Nẵng'), true)
  assert.equal(matchesSearch(product, 'Hanoi, Hoi An'), true)
  assert.equal(matchesSearch(product, 'Phu Quoc'), false)
  assert.equal(matchesSearch(product, ''), true)
})

test('filters combine alternatives within a group and intersect across groups', () => {
  const items = [
    {
      id: 'a',
      title: 'A',
      location: 'Hanoi',
      description: 'Breakfast',
      category: 'hotels',
      classification: '5-star hotel',
      price: 2000000,
      rating: 4.9,
    },
    {
      id: 'b',
      title: 'B',
      location: 'Da Nang',
      description: 'Beach',
      category: 'hotels',
      classification: '5-star resort',
      price: 4500000,
      rating: 4.8,
    },
    {
      id: 'c',
      title: 'C',
      location: 'Da Nang',
      description: 'Beach',
      category: 'hotels',
      classification: '4-star resort',
      price: 6000000,
      rating: 4.7,
    },
  ]
  const groups = [
    { options: ['Under 2,500,000 ₫', '2,500,000 – 5,000,000 ₫'] },
    { options: ['5-star luxury'] },
  ]
  const result = filterProducts(
    items,
    '',
    ['Under 2,500,000 ₫', '2,500,000 – 5,000,000 ₫', '5-star luxury'],
    groups,
    'price-desc',
  )
  assert.deepEqual(
    result.map((item) => item.id),
    ['b', 'a'],
  )
  assert.deepEqual(
    items.map((item) => item.id),
    ['a', 'b', 'c'],
  )
  assert.deepEqual(
    filterProducts(items, 'Đà Nẵng', [], groups, 'price-asc').map(
      (item) => item.id,
    ),
    ['b', 'c'],
  )
})

test('informational listings can sort alphabetically without changing the catalogue', () => {
  const items = [
    {
      id: 'b',
      title: 'Hoi An',
      location: '',
      description: '',
      category: 'attractions',
    },
    {
      id: 'a',
      title: 'Da Nang',
      location: '',
      description: '',
      category: 'attractions',
    },
  ]
  assert.deepEqual(
    filterProducts(items, '', [], [], 'name-asc').map(({ id }) => id),
    ['a', 'b'],
  )
  assert.deepEqual(
    items.map(({ id }) => id),
    ['b', 'a'],
  )
})
