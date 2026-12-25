import { useRef, useState } from 'react'
import { allProducts, productById, productUrl } from '../data/catalog'
import { useTravel } from '../context/useTravel'
import Link from '../components/Link'
import { navigate } from '../hooks/useRoute'
import { bookingTotal, formatDate, validateBooking } from '../lib/booking'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'
import {
  Breadcrumbs,
  Button,
  Counter,
  EmptyState,
  ErrorMessage,
} from '../components/ui'

export function Wishlist() {
  const { wishlist } = useTravel()
  const items = allProducts.filter((product) => wishlist.includes(product.id))
  return (
    <main id="main" className="container utility-page">
      <Breadcrumbs items={[{ label: 'Wishlist' }]} />
      <div className="page-intro">
        <span className="eyebrow">A little inspiration for later</span>
        <h1>Your wishlist</h1>
        <p>All the places you’re dreaming of, in one place.</p>
      </div>
      {items.length ? (
        <>
          <p className="muted wishlist-count">
            {items.length} saved experience{items.length > 1 ? 's' : ''}
          </p>
          <div className="product-grid">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="centered section-space">
            <Button href="/search" variant="outline">
              Find your next favorite
              <Icon name="arrow" size={17} />
            </Button>
          </div>
        </>
      ) : (
        <EmptyState
          icon="heart"
          title="Your next favorite is waiting"
          description="Tap the heart on any experience to save it here. A little daydreaming goes a long way."
        />
      )}
    </main>
  )
}

function CartItem({ item, editable = false }) {
  const { money, dispatch } = useTravel()
  const product = productById(item.productId)
  if (!product) return null
  const error = validateBooking(item, item.category)
  return (
    <article className={`cart-item ${error ? 'cart-item-invalid' : ''}`}>
      <Link href={productUrl(product)} className="cart-item-image">
        <img src={product.image} alt={product.title} />
      </Link>
      <div className="cart-item-content">
        <small>{product.location}</small>
        <h3>
          <Link href={productUrl(product)}>{product.title}</Link>
        </h3>
        <p>{item.optionName}</p>
        <span className="item-detail">
          <Icon name="calendar" size={16} />
          {formatDate(item.date)}
          {item.category === 'hotels' && ` – ${formatDate(item.endDate)}`}
        </span>
        <span className="item-detail">
          <Icon name="users" size={16} />
          {item.adults} adults
          {item.category === 'hotels' &&
            ` · ${item.rooms} room${item.rooms > 1 ? 's' : ''}`}
        </span>
        {error ? (
          <>
            <ErrorMessage>{error}</ErrorMessage>
            <Link href={productUrl(product)} className="text-link">
              Choose a new date
              <Icon name="arrow" size={15} />
            </Link>
          </>
        ) : (
          <span className="success">
            <Icon name="circleCheck" size={15} />
            Free cancellation available
          </span>
        )}
        <div className="cart-item-bottom">
          {editable && (
            <>
              <Counter
                label="Quantity"
                value={item.quantity}
                max={10}
                onChange={(quantity) =>
                  dispatch({ type: 'quantity', id: item.id, quantity })
                }
              />
              <button
                className="remove-item"
                aria-label={`Remove ${product.title} from cart`}
                onClick={() => dispatch({ type: 'remove', id: item.id })}
              >
                <Icon name="trash" size={16} />
                <span>Remove</span>
              </button>
            </>
          )}
          <strong>{money(bookingTotal(item))}</strong>
        </div>
      </div>
    </article>
  )
}

export function OrderSummary({
  children,
  items,
  title = 'Your booking summary',
}) {
  const { money } = useTravel()
  const total = items.reduce((sum, item) => sum + bookingTotal(item), 0)
  return (
    <aside className="order-summary content-panel">
      <h2>{title}</h2>
      <div className="summary-lines">
        {items.map((item) => {
          const product = productById(item.productId)
          return (
            <div key={item.id}>
              <span>
                {item.quantity > 1 && `${item.quantity} × `}
                {product?.title}
                <small>
                  {item.adults} adults · {formatDate(item.date)}
                </small>
              </span>
              <strong>{money(bookingTotal(item))}</strong>
            </div>
          )
        })}
      </div>
      <div className="summary-subtotal">
        <span>Subtotal</span>
        <strong>{money(total)}</strong>
      </div>
      <div className="summary-subtotal">
        <span>Taxes & fees</span>
        <span>Included</span>
      </div>
      <div className="order-total">
        <span>Total</span>
        <strong>{money(total)}</strong>
      </div>
      {children}
      <p className="secure-note">
        <Icon name="lock" size={15} />
        Demo checkout · No payment required
      </p>
    </aside>
  )
}

export function Cart() {
  const { cart } = useTravel()
  const invalid = cart.some((item) => validateBooking(item, item.category))
  return (
    <main id="main" className="container utility-page">
      <Breadcrumbs items={[{ label: 'Your cart' }]} />
      <div className="page-intro">
        <span className="eyebrow">Make room for a little adventure</span>
        <h1>Your cart</h1>
        <p>
          {cart.length
            ? 'You’re a few steps away from an unforgettable journey.'
            : 'Your Vietnam story starts here.'}
        </p>
      </div>
      {cart.length ? (
        <div className="commerce-layout">
          <div>
            <div className="cart-notice">
              <Icon name="shield" />
              <span>
                Flexible plans. Memorable experiences.{' '}
                <strong>You’re in good hands.</strong>
              </span>
            </div>
            <div className="cart-items">
              {cart.map((item) => (
                <CartItem key={item.id} item={item} editable />
              ))}
            </div>
            <Link href="/search" className="text-link continue-exploring">
              <Icon name="arrow" className="rotate-arrow" size={17} />
              Continue exploring
            </Link>
          </div>
          <OrderSummary items={cart}>
            {invalid ? (
              <ErrorMessage>
                Please update expired travel dates before continuing.
              </ErrorMessage>
            ) : (
              <Button href="/checkout" className="full-width">
                Proceed to checkout
                <Icon name="arrow" size={18} />
              </Button>
            )}
          </OrderSummary>
        </div>
      ) : (
        <EmptyState
          icon="cart"
          title="Your cart is ready for adventure"
          description="Find a stay, a cruise, or something you’ve always wanted to do. We’ll keep your favorites right here."
        />
      )}
    </main>
  )
}

export function Checkout() {
  const { cart, profile, placeOrder } = useTravel()
  const [contact, setContact] = useState({
    name: profile?.name || '',
    email: profile?.email || '',
    phone: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const submitted = useRef(false)
  const invalid = cart.some((item) => validateBooking(item, item.category))

  function submit(event) {
    event.preventDefault()
    if (submitted.current) return
    if (
      !contact.name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())
    ) {
      setError('Please enter your name and a valid email address.')
      return
    }
    submitted.current = true
    setSubmitting(true)
    const result = placeOrder(contact)
    if (result.error) {
      setError(result.error)
      submitted.current = false
      setSubmitting(false)
      return
    }
    navigate(`/booking/${result.order.id}`)
  }

  if (!cart.length)
    return (
      <main id="main" className="container utility-page">
        <EmptyState
          icon="cart"
          title="Let’s find your next adventure first"
          description="Add an experience to your cart to continue to checkout."
        />
      </main>
    )
  return (
    <main id="main" className="container utility-page checkout-page">
      <Breadcrumbs
        items={[{ label: 'Your cart', href: '/cart' }, { label: 'Checkout' }]}
      />
      <div className="checkout-progress">
        <span className="complete">
          <Icon name="circleCheck" size={17} />
          Your selection
        </span>
        <span className="active">
          <b>2</b>Your details
        </span>
        <span>
          <b>3</b>Confirmation
        </span>
      </div>
      <div className="page-intro">
        <h1>Let’s make it a journey</h1>
        <p>One last step before your next great story.</p>
      </div>
      <form onSubmit={submit} className="commerce-layout">
        <div className="checkout-fields">
          <section className="content-panel">
            <h2>
              <span className="step-number">1</span>Who’s joining the adventure?
            </h2>
            <p className="muted">
              Your booking details will be saved with this contact information.
            </p>
            <label className="form-label">
              Full name
              <input
                name="name"
                autoComplete="name"
                value={contact.name}
                onChange={(event) =>
                  setContact({ ...contact, name: event.target.value })
                }
                required
                maxLength={100}
                placeholder="As it appears on your ID"
              />
            </label>
            <div className="form-two-column">
              <label className="form-label">
                Email address
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={contact.email}
                  onChange={(event) =>
                    setContact({ ...contact, email: event.target.value })
                  }
                  required
                  maxLength={180}
                  placeholder="you@example.com"
                />
              </label>
              <label className="form-label">
                Phone number <span className="muted">(optional)</span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={contact.phone}
                  onChange={(event) =>
                    setContact({ ...contact, phone: event.target.value })
                  }
                  maxLength={30}
                  placeholder="+84"
                />
              </label>
            </div>
          </section>
          <section className="content-panel">
            <h2>
              <span className="step-number">2</span>Review your experiences
            </h2>
            {cart.map((item) => (
              <div className="checkout-experience" key={item.id}>
                <img src={productById(item.productId)?.image} alt="" />
                <div>
                  <h3>{productById(item.productId)?.title}</h3>
                  <p>{item.optionName}</p>
                  <small>
                    {formatDate(item.date)} · {item.adults} adults · Quantity{' '}
                    {item.quantity}
                  </small>
                </div>
              </div>
            ))}
            <Link href="/cart" className="text-link">
              Edit your selection
            </Link>
          </section>
          <section className="content-panel">
            <h2>
              <span className="step-number">3</span>Complete your demo booking
            </h2>
            <div className="demo-note">
              <Icon name="info" />
              <div>
                <strong>A preview of your next adventure</strong>
                <p>
                  This is a demonstration. No payment will be taken, no
                  reservation will be sent to a supplier, and no confirmation
                  email will be sent. Contact details and bookings stay in this
                  browser.
                </p>
              </div>
            </div>
            <label className="consent-label">
              <input type="checkbox" required />
              <span>
                I understand this is a demo and agree to the{' '}
                <Link href="/terms">Terms & Conditions</Link> and{' '}
                <Link href="/privacy">Privacy Policy</Link>.
              </span>
            </label>
          </section>
        </div>
        <OrderSummary items={cart}>
          {invalid && (
            <ErrorMessage>
              A travel date has passed. Please update your cart.
            </ErrorMessage>
          )}
          <ErrorMessage>{error}</ErrorMessage>
          <Button
            type="submit"
            className="full-width"
            disabled={submitting || invalid}
          >
            {submitting ? 'Creating your itinerary…' : 'Confirm demo booking'}
            <Icon name="arrow" size={18} />
          </Button>
        </OrderSummary>
      </form>
    </main>
  )
}

export function Confirmation({ id }) {
  const { orders, money } = useTravel()
  const order = orders.find((item) => item.id === id)
  if (!order)
    return (
      <main id="main" className="container utility-page">
        <EmptyState
          icon="ticket"
          title="We couldn’t find that booking"
          description="Demo bookings are saved in the browser where they were created."
          action="View my trips"
          href="/bookings"
        />
      </main>
    )
  const cancelled = order.status === 'cancelled'

  function downloadItinerary() {
    const text = [
      `VIETJOURNEY — DEMO ITINERARY`,
      `Reference: ${order.id}`,
      `Status: ${order.status}`,
      '',
      'This is a demo. This document is not a valid ticket or supplier reservation.',
      '',
      ...order.items.flatMap((item) => [
        productById(item.productId)?.title,
        item.optionName,
        `${formatDate(item.date)}${item.endDate ? ` – ${formatDate(item.endDate)}` : ''}`,
        `${item.adults} adults · ${item.rooms} room(s) · Quantity: ${item.quantity}`,
        `Total: ${bookingTotal(item).toLocaleString('en-US')} VND`,
        '',
      ]),
      `Total booking: ${order.total.toLocaleString('en-US')} VND`,
      'View and manage this demo itinerary in the browser where it was created.',
    ].join('\n')
    const url = URL.createObjectURL(
      new Blob([text], { type: 'text/plain;charset=utf-8' }),
    )
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `${order.id}-itinerary.txt`
    anchor.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return (
    <main id="main" className="container utility-page confirmation-page">
      <div className={`confirmation-hero ${cancelled ? 'cancelled' : ''}`}>
        <span className="confirmation-icon">
          <Icon name={cancelled ? 'close' : 'check'} size={38} />
        </span>
        <span className="eyebrow">
          {cancelled
            ? 'Plans change. We understand.'
            : 'A little adventure looks good on you'}
        </span>
        <h1>
          {cancelled
            ? 'Your demo booking is cancelled'
            : 'Vietnam, here you come!'}
        </h1>
        <p>
          {cancelled
            ? 'Your itinerary has been updated in this browser.'
            : `Thanks, ${order.contact?.name?.split(' ')[0] || 'traveler'}. Your demo itinerary is ready.`}
        </p>
        <span className="booking-reference">
          Booking reference <strong>{order.id}</strong>
        </span>
      </div>
      <div className="confirmation-content">
        <p className="demo-note">
          <Icon name="info" />
          Demo confirmation — no payment, email, or actual supplier reservation.
        </p>
        {order.items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
        <div className="confirmation-total">
          <span>Total {cancelled ? 'cancelled' : 'demo value'}</span>
          <strong>{money(order.total)}</strong>
        </div>
        <div className="confirmation-actions">
          <Button onClick={downloadItinerary} variant="outline">
            <Icon name="ticket" size={18} />
            Download itinerary
          </Button>
          <Button href="/bookings">
            Manage my trips
            <Icon name="arrow" size={18} />
          </Button>
        </div>
        <div className="info-grid">
          <div className="info-tile">
            <Icon name="calendar" />
            <h3>Make the most of your days</h3>
            <p>Keep your dates and experience details together in My trips.</p>
          </div>
          <div className="info-tile">
            <Icon name="headset" />
            <h3>We’re here for the journey</h3>
            <p>
              Find answers and planning tips in our{' '}
              <Link href="/help">Help Center</Link>.
            </p>
          </div>
        </div>
        <p className="fine-print centered">
          Created {formatDate(order.createdAt.slice(0, 10))}. Demo details are
          stored locally on this device.
        </p>
        <Button href="/" variant="outline">
          Keep exploring Vietnam
        </Button>
      </div>
    </main>
  )
}
