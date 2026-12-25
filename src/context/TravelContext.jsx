import { useEffect, useReducer, useState } from 'react'
import { allProducts, getDetail, productById } from '../data/catalog'
import { bookingTotal, MAX_QUANTITY, validateBooking } from '../lib/booking'
import { readStored, writeStored } from '../lib/storage'
import { restoreItems, restoreOrders } from '../lib/travel-state'

import { TravelContext } from './useTravel'
const currencies = {
  VND: { rate: 1, symbol: '₫' },
  USD: { rate: 1 / 25500, symbol: '$' },
  EUR: { rate: 1 / 27000, symbol: '€' },
}

function initialState() {
  return {
    wishlist: readStored(
      'wishlist',
      [],
      (value) =>
        Array.isArray(value) &&
        value.every(
          (id) =>
            typeof id === 'string' &&
            allProducts.some((product) => product.id === id),
        ),
    ),
    cart: restoreItems(
      readStored('cart', [], Array.isArray),
      productById,
      getDetail,
    ),
    orders: restoreOrders(
      readStored('orders', [], Array.isArray),
      productById,
      getDetail,
    ),
    profile: readStored(
      'profile',
      null,
      (value) =>
        value === null ||
        (typeof value === 'object' &&
          typeof value.name === 'string' &&
          typeof value.email === 'string'),
    ),
    currency: readStored('currency', 'VND', (value) =>
      Object.hasOwn(currencies, value),
    ),
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'wishlist':
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id)
          ? state.wishlist.filter((id) => id !== action.id)
          : [...state.wishlist, action.id],
      }
    case 'add': {
      const matching = state.cart.find(
        (item) =>
          item.productId === action.item.productId &&
          item.optionId === action.item.optionId &&
          item.date === action.item.date &&
          item.endDate === action.item.endDate &&
          item.adults === action.item.adults &&
          item.rooms === action.item.rooms,
      )
      return {
        ...state,
        cart: matching
          ? state.cart.map((item) =>
              item.id === matching.id
                ? {
                    ...item,
                    quantity: Math.min(MAX_QUANTITY, item.quantity + 1),
                  }
                : item,
            )
          : [...state.cart, action.item],
      }
    }
    case 'remove':
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.id),
      }
    case 'quantity':
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.id
            ? {
                ...item,
                quantity: Math.min(MAX_QUANTITY, Math.max(1, action.quantity)),
              }
            : item,
        ),
      }
    case 'profile':
      return { ...state, profile: action.profile }
    case 'currency':
      return { ...state, currency: action.currency }
    case 'order':
      return { ...state, cart: [], orders: [action.order, ...state.orders] }
    case 'cancel':
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.id ? { ...order, status: 'cancelled' } : order,
        ),
      }
    default:
      return state
  }
}

export function TravelProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState)
  const [toast, setToast] = useState('')
  const [storageAvailable, setStorageAvailable] = useState(true)

  useEffect(() => {
    const results = Object.entries(state).map(([key, value]) =>
      writeStored(key, value),
    )
    // Persistence failures are external system state that the UI must report.
    // oxlint-disable-next-line react/set-state-in-effect
    setStorageAvailable(results.every(Boolean))
  }, [state])

  useEffect(() => {
    if (!toast) return
    const timeout = setTimeout(() => setToast(''), 4000)
    return () => clearTimeout(timeout)
  }, [toast])

  const money = (amount) => {
    const currency = currencies[state.currency]
    const value = new Intl.NumberFormat('en-US', {
      maximumFractionDigits: state.currency === 'VND' ? 0 : 2,
    }).format(amount * currency.rate)
    return state.currency === 'VND'
      ? `${value} ₫`
      : `${currency.symbol}${value}`
  }

  function addToCart(product, option, booking) {
    const error = validateBooking(booking, product.category)
    if (error) return error
    const capacity =
      option.capacity * (product.category === 'hotels' ? booking.rooms : 1)
    if (booking.adults > capacity)
      return `This selection accommodates up to ${capacity} adults. Please choose another option or adjust your group.`
    if (state.cart.length >= 50)
      return 'Your cart is full. Please remove an item before adding another.'
    const item = {
      id: crypto.randomUUID(),
      productId: product.id,
      category: product.category,
      optionId: option.id,
      optionName: option.name,
      price: option.price,
      unit: option.unit,
      ...booking,
      quantity: 1,
    }
    dispatch({ type: 'add', item })
    setToast('Added to your cart. Your next adventure is getting closer!')
    return ''
  }

  function placeOrder(contact) {
    if (!state.cart.length) return { error: 'Your cart is empty.' }
    const invalid = state.cart.find((item) =>
      validateBooking(item, item.category),
    )
    if (invalid)
      return {
        error: 'A travel date has passed. Please update the item in your cart.',
      }
    const order = {
      id: `VJ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
      items: state.cart.map((item) => ({ ...item })),
      total: state.cart.reduce((sum, item) => sum + bookingTotal(item), 0),
      contact: {
        name: contact.name.trim(),
        email: contact.email.trim(),
        phone: contact.phone.trim(),
      },
    }
    dispatch({ type: 'order', order })
    return { order }
  }

  return (
    <TravelContext.Provider
      value={{
        ...state,
        dispatch,
        money,
        toast,
        notify: setToast,
        storageAvailable,
        addToCart,
        placeOrder,
      }}
    >
      {children}
    </TravelContext.Provider>
  )
}
