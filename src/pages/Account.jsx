import { useState } from 'react'
import { useTravel } from '../context/useTravel'
import Link from '../components/Link'
import { bookingTotal, formatDate, isCancellable, today } from '../lib/booking'
import { productById } from '../data/catalog'
import Icon from '../components/Icon'
import {
  Breadcrumbs,
  Button,
  EmptyState,
  ErrorMessage,
  Modal,
} from '../components/ui'

export function Account() {
  const { profile, dispatch, orders, wishlist, notify } = useTravel()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(profile?.name || '')
  const [email, setEmail] = useState(profile?.email || '')
  const [error, setError] = useState('')
  function submit(event) {
    event.preventDefault()
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter your name and a valid email address.')
      return
    }
    dispatch({
      type: 'profile',
      profile: { name: name.trim(), email: email.trim() },
    })
    setEditing(false)
    notify('Your demo profile is ready. Let’s explore!')
  }
  return (
    <main id="main" className="container utility-page">
      <Breadcrumbs items={[{ label: 'Your profile' }]} />
      {profile && !editing ? (
        <>
          <div className="account-welcome">
            <span className="account-avatar">
              {profile.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <span className="eyebrow">Your journey, your way</span>
              <h1>Hello, {profile.name.split(' ')[0]}.</h1>
              <p>{profile.email}</p>
            </div>
            <span className="badge">Demo profile</span>
          </div>
          <div className="account-grid">
            {[
              {
                icon: 'ticket',
                title: 'My trips',
                count: `${orders.length} demo booking${orders.length !== 1 ? 's' : ''}`,
                href: '/bookings',
              },
              {
                icon: 'heart',
                title: 'My wishlist',
                count: `${wishlist.length} saved experience${wishlist.length !== 1 ? 's' : ''}`,
                href: '/wishlist',
              },
              {
                icon: 'headset',
                title: 'Need a hand?',
                count: 'We’re here for your journey',
                href: '/help',
              },
            ].map((item) => (
              <Link href={item.href} className="account-tile" key={item.href}>
                <span className="reason-icon">
                  <Icon name={item.icon} size={24} />
                </span>
                <h2>{item.title}</h2>
                <p>{item.count}</p>
                <Icon name="arrow" size={18} />
              </Link>
            ))}
          </div>
          <section className="content-panel account-settings">
            <h2>Personal details</h2>
            <dl>
              <div>
                <dt>Name</dt>
                <dd>{profile.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{profile.email}</dd>
              </div>
            </dl>
            <div className="inline-actions">
              <Button
                variant="outline"
                onClick={() => {
                  setName(profile.name)
                  setEmail(profile.email)
                  setEditing(true)
                }}
              >
                Edit details
              </Button>
              <button
                className="text-link"
                onClick={() => {
                  dispatch({ type: 'profile', profile: null })
                  notify('You’ve signed out of your demo profile.')
                }}
              >
                Sign out
              </button>
            </div>
            <p className="fine-print">
              This profile is saved only in this browser. It does not create an
              online account.
            </p>
          </section>
        </>
      ) : (
        <div className="auth-layout">
          <div className="auth-visual">
            <img
              src="/images/e09116ea1127.png"
              alt="A peaceful cruise through Ha Long Bay"
            />
            <div>
              <span className="eyebrow">A whole Vietnam to discover</span>
              <h2>
                Go somewhere.
                <br />
                Feel something.
                <br />
                Remember forever.
              </h2>
            </div>
          </div>
          <form onSubmit={submit} className="auth-form">
            <span className="reason-icon">
              <Icon name="user" size={26} />
            </span>
            <span className="eyebrow">Welcome to VietJourney</span>
            <h1>
              {editing
                ? 'Make yourself at home'
                : 'Your next story starts here'}
            </h1>
            <p className="muted">
              Save your favorites, plan your days, and keep every adventure in
              one place.
            </p>
            <label className="form-label">
              Your name
              <input
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                maxLength={100}
                placeholder="What should we call you?"
              />
            </label>
            <label className="form-label">
              Email address
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                maxLength={180}
                placeholder="you@example.com"
              />
            </label>
            <ErrorMessage>{error}</ErrorMessage>
            <Button type="submit" className="full-width">
              {editing ? 'Save changes' : 'Continue with demo profile'}
              <Icon name="arrow" size={18} />
            </Button>
            {editing && (
              <Button variant="outline" onClick={() => setEditing(false)}>
                Cancel
              </Button>
            )}
            <p className="demo-note">
              <Icon name="info" size={17} />
              This is a local demo profile, without authentication. No password
              or email verification is required.
            </p>
            <p className="fine-print">
              By continuing you agree to our{' '}
              <Link href="/terms">Terms & Conditions</Link> and{' '}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </form>
        </div>
      )}
    </main>
  )
}

export function Bookings() {
  const { orders, money, dispatch, notify } = useTravel()
  const [tab, setTab] = useState('all')
  const [cancelling, setCancelling] = useState(null)
  const filtered = orders.filter(
    (order) =>
      tab === 'all' ||
      (tab === 'past'
        ? order.status !== 'cancelled' &&
          order.items.every((item) => item.date < today())
        : tab === 'confirmed'
          ? order.status === 'confirmed' &&
            order.items.some((item) => item.date >= today())
          : order.status === tab),
  )
  return (
    <main id="main" className="container utility-page">
      <Breadcrumbs
        items={[{ label: 'Profile', href: '/account' }, { label: 'My trips' }]}
      />
      <div className="page-intro">
        <span className="eyebrow">Collect moments, keep the memories</span>
        <h1>My trips</h1>
        <p>Every little detail for your next big adventure.</p>
      </div>
      <div className="booking-tabs" aria-label="Filter bookings">
        {[
          ['all', 'All trips'],
          ['confirmed', 'Upcoming'],
          ['past', 'Past trips'],
          ['cancelled', 'Cancelled'],
        ].map(([value, label]) => (
          <button
            key={value}
            className={tab === value ? 'active' : ''}
            onClick={() => setTab(value)}
            aria-pressed={tab === value}
          >
            {label}
          </button>
        ))}
      </div>
      {filtered.length ? (
        <div className="booking-list">
          {filtered.map((order) => (
            <article className="booking-order content-panel" key={order.id}>
              <div className="booking-order-heading">
                <span
                  className={`status-badge ${order.status === 'cancelled' ? 'status-cancelled' : ''}`}
                >
                  <Icon
                    name={
                      order.status === 'cancelled' ? 'close' : 'circleCheck'
                    }
                    size={15}
                  />
                  {order.status === 'cancelled'
                    ? 'Cancelled'
                    : 'Demo confirmed'}
                </span>
                <span className="fine-print">
                  {order.id} · Created{' '}
                  {formatDate(order.createdAt.slice(0, 10))}
                </span>
              </div>
              {order.items.map((item) => {
                const product = productById(item.productId)
                return (
                  <div className="booked-experience" key={item.id}>
                    <img src={product?.image} alt={product?.title} />
                    <div>
                      <h3>{product?.title}</h3>
                      <p>{item.optionName}</p>
                      <span className="item-detail">
                        <Icon name="calendar" size={16} />
                        {formatDate(item.date)} · {item.adults} adults
                      </span>
                    </div>
                    <strong>{money(bookingTotal(item))}</strong>
                  </div>
                )
              })}
              <div className="booking-order-footer">
                <strong>Total: {money(order.total)}</strong>
                <div className="inline-actions">
                  {isCancellable(order) && (
                    <button
                      className="text-link"
                      onClick={() => setCancelling(order.id)}
                    >
                      Cancel demo booking
                    </button>
                  )}
                  <Button
                    href={`/booking/${order.id}`}
                    variant="outline"
                    className="button-small"
                  >
                    View details
                    <Icon name="arrow" size={16} />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon="ticket"
          title={
            orders.length
              ? 'No trips in this collection yet'
              : 'Your next chapter is unwritten'
          }
          description="From a quiet bay to a city full of life, find an experience that feels like you."
        />
      )}
      {cancelling && (
        <Modal title="A change of plans?" onClose={() => setCancelling(null)}>
          <p className="muted">
            Cancel demo booking <strong>{cancelling}</strong>? Your itinerary
            will be marked as cancelled. No payment was taken and no refund is
            needed.
          </p>
          <Button
            className="full-width"
            onClick={() => {
              dispatch({ type: 'cancel', id: cancelling })
              setCancelling(null)
              notify('Your demo booking has been cancelled.')
            }}
          >
            Yes, cancel demo booking
          </Button>
          <Button
            className="full-width"
            variant="outline"
            onClick={() => setCancelling(null)}
          >
            Keep my trip
          </Button>
        </Modal>
      )}
    </main>
  )
}
