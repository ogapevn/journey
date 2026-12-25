import { bookingTotal, MAX_QUANTITY, validateBooking } from './booking.js'

/** Restore untrusted browser data using the catalog as the source of prices. */
export function restoreItems(value, findProduct, getProductDetail) {
  if (!Array.isArray(value)) return []
  const identifiers = new Set()
  return value.slice(0, 50).flatMap((entry) => {
    if (
      !entry ||
      typeof entry !== 'object' ||
      typeof entry.id !== 'string' ||
      !entry.id ||
      entry.id.length > 100 ||
      identifiers.has(entry.id)
    )
      return []
    const product = findProduct(entry.productId)
    if (
      !product ||
      validateBooking(entry, product.category, { allowPast: true })
    )
      return []
    const option = getProductDetail(product).options.find(
      (item) => item.id === entry.optionId,
    )
    if (
      !option ||
      !Number.isInteger(entry.quantity) ||
      entry.quantity < 1 ||
      entry.quantity > MAX_QUANTITY ||
      entry.adults >
        option.capacity * (product.category === 'hotels' ? entry.rooms || 1 : 1)
    )
      return []
    identifiers.add(entry.id)
    return [
      {
        id: entry.id,
        productId: product.id,
        optionId: option.id,
        date: entry.date,
        endDate: product.category === 'hotels' ? entry.endDate : undefined,
        adults: entry.adults,
        rooms: product.category === 'hotels' ? entry.rooms || 1 : 1,
        quantity: entry.quantity,
        price: option.price,
        unit: option.unit,
        category: product.category,
        optionName: option.name,
      },
    ]
  })
}

export function restoreOrders(value, findProduct, getProductDetail) {
  if (!Array.isArray(value)) return []
  const identifiers = new Set()
  return value.slice(0, 100).flatMap((order) => {
    if (
      !order ||
      !/^VJ-[A-F\d]{8}$/.test(order.id) ||
      identifiers.has(order.id) ||
      !['confirmed', 'cancelled'].includes(order.status) ||
      typeof order.createdAt !== 'string' ||
      !Number.isFinite(Date.parse(order.createdAt))
    )
      return []
    const items = restoreItems(order.items, findProduct, getProductDetail)
    if (!items.length || items.length !== order.items.length) return []
    identifiers.add(order.id)
    const contact =
      order.contact && typeof order.contact === 'object' ? order.contact : {}
    return [
      {
        id: order.id,
        status: order.status,
        createdAt: new Date(order.createdAt).toISOString(),
        items,
        total: items.reduce((sum, item) => sum + bookingTotal(item), 0),
        contact: {
          name:
            typeof contact.name === 'string' ? contact.name.slice(0, 100) : '',
          email:
            typeof contact.email === 'string'
              ? contact.email.slice(0, 180)
              : '',
          phone:
            typeof contact.phone === 'string' ? contact.phone.slice(0, 30) : '',
        },
      },
    ]
  })
}
