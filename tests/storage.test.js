import test from 'node:test'
import assert from 'node:assert/strict'
import { restoreItems, restoreOrders } from '../src/lib/travel-state.js'

const findProduct = (id) =>
  id === 'transfer' ? { id, category: 'transportation' } : undefined
const getDetail = () => ({
  options: [
    {
      id: 'sedan',
      name: 'Sedan',
      price: 350000,
      unit: 'per vehicle',
      capacity: 3,
    },
  ],
})
const valid = {
  id: 'item-1',
  productId: 'transfer',
  optionId: 'sedan',
  date: '2027-06-01',
  adults: 2,
  quantity: 1,
  rooms: 1,
}

test('browser data cannot override catalog prices or vehicle capacity', () => {
  assert.equal(
    restoreItems([{ ...valid, price: 1 }], findProduct, getDetail)[0].price,
    350000,
  )
  assert.deepEqual(
    restoreItems([{ ...valid, adults: 4 }], findProduct, getDetail),
    [],
  )
  assert.deepEqual(
    restoreItems([{ ...valid, quantity: -1 }], findProduct, getDetail),
    [],
  )
  assert.deepEqual(
    restoreItems([{ ...valid, productId: 'unknown' }], findProduct, getDetail),
    [],
  )
  assert.equal(restoreItems([valid, valid], findProduct, getDetail).length, 1)
})

test('expired cart items are preserved so the user can update their dates', () => {
  const items = restoreItems(
    [{ ...valid, date: '2020-01-01' }],
    findProduct,
    getDetail,
  )
  assert.equal(items.length, 1)
  assert.equal(items[0].date, '2020-01-01')
})

test('malformed orders are discarded and valid totals are recalculated', () => {
  assert.deepEqual(
    restoreOrders([null, {}, { items: null }], findProduct, getDetail),
    [],
  )
  const order = {
    id: 'VJ-A123B456',
    createdAt: '2026-12-23T00:00:00Z',
    status: 'confirmed',
    total: 1,
    items: [valid],
  }
  const restored = restoreOrders([order], findProduct, getDetail)
  assert.equal(restored.length, 1)
  assert.equal(restored[0].total, 350000)
  assert.equal(restored[0].contact.name, '')
  assert.deepEqual(
    restoreOrders(
      [{ ...order, createdAt: 'bad-date' }],
      findProduct,
      getDetail,
    ),
    [],
  )
})
