import { useState } from 'react'
import { categories } from '../data/catalog'
import { contactDetails } from '../data/contact'
import { useTravel } from '../context/useTravel'
import Link from './Link'
import Icon from './Icon'
import ContactChannels, { PhoneLink } from './ContactChannels'
import { navigate } from '../hooks/useRoute'
import { Modal } from './ui'

export function Logo({ footer = false }) {
  return (
    <Link
      href="/"
      className={`brand ${footer ? 'brand-footer' : ''}`}
      aria-label="VietJourney home"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="10" fill="#FF5533" />
        <path
          d="M18 7C13.029 7 9 11.029 9 16C9 22.5 18 29.5 18 29.5C18 29.5 27 22.5 27 16C27 11.029 22.971 7 18 7Z"
          fill="#FFF"
        />
        <circle cx="18" cy="15.5" r="3.5" fill="#1A2B49" />
      </svg>
      <span>VietJourney</span>
    </Link>
  )
}

export function CategoryNav({ active, onChange, home = false }) {
  return (
    <nav
      className={`category-nav ${home ? 'category-nav-home' : ''}`}
      aria-label="Travel ideas"
    >
      {categories.map((category) => {
        const content = (
          <>
            <Icon name={category.icon} size={home ? 20 : 18} />
            <span>{category.label}</span>
          </>
        )
        return onChange ? (
          <button
            key={category.id}
            type="button"
            aria-current={active === category.id ? 'true' : undefined}
            className={active === category.id ? 'active' : ''}
            onClick={() => onChange(category.id)}
          >
            {content}
          </button>
        ) : (
          <Link
            key={category.id}
            href={`/${category.id}`}
            aria-current={active === category.id ? 'page' : undefined}
            className={active === category.id ? 'active' : ''}
          >
            {content}
          </Link>
        )
      })}
    </nav>
  )
}

export function Header({ active, home = false, detail = false }) {
  const { wishlist, currency, dispatch } = useTravel()
  const [settings, setSettings] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className={`site-header ${home ? 'home-header' : ''} ${detail ? 'activity-header' : ''}`}
      >
        <div className="container header-content">
          <Logo />
          {detail && (
            <form
              className="activity-header-search"
              role="search"
              aria-label="Search experiences"
              onSubmit={(event) => {
                event.preventDefault()
                navigate(
                  `/search${searchQuery.trim() ? `?${new URLSearchParams({ q: searchQuery.trim() })}` : ''}`,
                )
              }}
            >
              <Icon name="search" size={19} />
              <input
                aria-label="Find places and things to do"
                type="search"
                placeholder="Find places and things to do"
                value={searchQuery}
                maxLength={120}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <button type="submit">Search</button>
            </form>
          )}
          <nav className="header-actions" aria-label="Explore and contact">
            <button
              className="nav-action desktop-only"
              onClick={() => setSettings(true)}
            >
              {currency}{' '}
              {currency === 'VND' ? '₫' : currency === 'USD' ? '$' : '€'}
            </button>
            <Link
              href="/wishlist"
              className="nav-action"
              aria-label={`Wishlist, ${wishlist.length} saved experiences`}
            >
              <Icon name="heart" />
              <span className="nav-label">Saved ideas</span>
              <span className="count-badge">{wishlist.length}</span>
            </Link>
            <PhoneLink className="header-phone">
              <span className="desktop-only">
                {contactDetails.phoneDisplay}
              </span>
            </PhoneLink>
            <Link
              href="/contact"
              className="button button-primary header-contact"
            >
              <span className="desktop-copy">Plan your trip</span>
              <span className="mobile-only">Contact</span>
            </Link>
          </nav>
        </div>
        {!home && (
          <div className="header-category">
            <div className="container">
              {detail ? (
                <nav
                  className="activity-header-nav"
                  aria-label="Explore Vietnam"
                >
                  <Link href="/destinations">Explore Vietnam</Link>
                  <span>·</span>
                  <Link href="/destinations">
                    Places to see
                    <Icon name="down" size={16} />
                  </Link>
                  <Link href="/search">
                    Things to do
                    <Icon name="down" size={16} />
                  </Link>
                </nav>
              ) : (
                <CategoryNav active={active} />
              )}
            </div>
          </div>
        )}
      </header>
      {settings && (
        <Modal title="Display currency" onClose={() => setSettings(false)}>
          <label className="form-label">
            Currency
            <select
              value={currency}
              onChange={(event) =>
                dispatch({ type: 'currency', currency: event.target.value })
              }
            >
              <option value="VND">Vietnamese Dong (₫)</option>
              <option value="USD">US Dollar ($)</option>
              <option value="EUR">Euro (€)</option>
            </select>
          </label>
          <p className="fine-print">
            USD and EUR guide prices are approximate. We’ll confirm your quote
            directly in chat.
          </p>
          <button
            className="button button-primary full-width"
            onClick={() => setSettings(false)}
          >
            Save preferences
          </button>
        </Modal>
      )}
    </>
  )
}

export function Footer({ compact = false }) {
  const { currency, dispatch } = useTravel()
  const [year] = useState(() => new Date().getFullYear())
  const currencyOptions = (
    <>
      <option value="VND">Vietnamese Dong (₫)</option>
      <option value="USD">US Dollar ($)</option>
      <option value="EUR">Euro (€)</option>
    </>
  )
  return (
    <footer className={`site-footer ${compact ? 'compact-footer' : ''}`}>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-preferences">
            <Logo footer />
            <p className="footer-intro">
              Vietnam travel ideas, shaped around you.
            </p>
            <PhoneLink />
            <label>
              Display currency
              <select
                aria-label="Footer currency"
                value={currency}
                onChange={(event) =>
                  dispatch({ type: 'currency', currency: event.target.value })
                }
              >
                {currencyOptions}
              </select>
            </label>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/search">All experiences</Link>
            <Link href="/destinations">Destinations</Link>
            <Link href="/wishlist">Saved ideas</Link>
          </div>
          <div>
            <h3>Information</h3>
            <Link href="/about">About Us</Link>
            <Link href="/help">Help Center</Link>
            <Link href="/terms">Terms & Conditions</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
          <div>
            <h3>Plan with us</h3>
            <Link href="/contact">Contact our team</Link>
            <ContactChannels compact />
          </div>
        </div>
        <div className="mobile-footer">
          <div className="footer-contact-mobile">
            <PhoneLink />
            <ContactChannels compact />
          </div>
          <div className="mobile-footer-preferences footer-preferences">
            <label>
              Display currency
              <select
                aria-label="Mobile footer currency"
                value={currency}
                onChange={(event) =>
                  dispatch({ type: 'currency', currency: event.target.value })
                }
              >
                {currencyOptions}
              </select>
            </label>
          </div>
          <div className="mobile-footer-links">
            <Link href="/about">About Us</Link>
            <Link href="/help">Help Center</Link>
            <Link href="/destinations">Destinations</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/terms">Terms & Conditions</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
          <p className="mobile-footer-copyright">
            © {year} VietJourney. Crafted for travelers exploring Vietnam.
          </p>
        </div>
        <div className="footer-bottom">
          © {year} VietJourney. Crafted for travelers exploring Vietnam.
        </div>
      </div>
    </footer>
  )
}

export function Toast() {
  const { toast, storageAvailable } = useTravel()
  return (
    <>
      <div
        className={`toast ${toast ? 'is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toast && (
          <>
            <Icon name="circleCheck" />
            {toast}
          </>
        )}
      </div>
      {!storageAvailable && (
        <div className="storage-notice" role="status">
          Browser storage is unavailable. Your selections will last for this
          visit only.
        </div>
      )}
    </>
  )
}
