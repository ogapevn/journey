import { useState } from 'react'
import { buildInquiryMessage } from '../data/contact'
import { today } from '../lib/booking'
import { productUrl } from '../data/catalog'
import { useTravel } from '../context/useTravel'
import Icon from './Icon'
import ContactChannels, { PhoneLink } from './ContactChannels'

export default function InquiryPanel({ product, selected, compact = false }) {
  const { money, notify } = useTravel()
  const [destination, setDestination] = useState('')
  const [date, setDate] = useState('')
  const [travelers, setTravelers] = useState('2')
  const [notes, setNotes] = useState('')
  const [showMessage, setShowMessage] = useState(false)
  const message = buildInquiryMessage({
    title: product?.title || destination,
    option: selected?.name || '',
    url: product
      ? new URL(productUrl(product), window.location.origin).href
      : '',
    date,
    travelers,
    notes,
  })
  function validateNavigation(event) {
    if (!event.currentTarget.closest('form').reportValidity())
      event.preventDefault()
  }
  async function copyMessage(event) {
    if (!event.currentTarget.closest('form').reportValidity()) return
    try {
      await navigator.clipboard.writeText(message)
      notify('Trip details copied. Paste them into your chat.')
    } catch {
      setShowMessage(true)
    }
  }
  const wishesField = (
    <label className="form-label">
      Your wishes
      <textarea
        value={notes}
        maxLength={1500}
        rows={3}
        placeholder="Trip length, children, interests or special requests…"
        onChange={(event) => setNotes(event.target.value)}
      />
    </label>
  )
  return (
    <aside
      className={`inquiry-panel content-panel ${compact ? 'activity-inquiry' : ''}`}
      id="inquiry"
      aria-label="Trip enquiry"
    >
      {product ? (
        <div className="inquiry-price">
          <small>Guide price from</small>
          <strong>{money(selected?.price ?? product.price)}</strong>
          <span>{selected?.unit || product.unit}</span>
          {selected && <p className="selected-option-name">{selected.name}</p>}
        </div>
      ) : (
        <span className="eyebrow">A journey made for you</span>
      )}
      {!compact && <h2>Let’s plan your trip</h2>}
      {!compact && (
        <p>
          Tell us your dates and wishes. We’ll help you shape the itinerary and
          confirm a personalised quote.
        </p>
      )}
      <form onSubmit={(event) => event.preventDefault()}>
        {!product && (
          <label className="form-label">
            Destination or experience
            <input
              value={destination}
              maxLength={120}
              placeholder="Where would you like to go?"
              onChange={(event) => setDestination(event.target.value)}
            />
          </label>
        )}
        <div className="inquiry-fields">
          <label className="form-label">
            Preferred date
            <input
              type="date"
              aria-label="Preferred date"
              value={date}
              min={today()}
              max="2100-12-31"
              onChange={(event) => setDate(event.target.value)}
            />
          </label>
          <label className="form-label">
            Travelers
            <input
              type="number"
              aria-label="Travelers"
              min="1"
              step="1"
              value={travelers}
              onChange={(event) => setTravelers(event.target.value)}
            />
          </label>
        </div>
        {compact ? (
          <details className="activity-add-message">
            <summary>Add a message</summary>
            {wishesField}
          </details>
        ) : (
          wishesField
        )}
        <ContactChannels
          message={message}
          onNavigate={validateNavigation}
          whatsappLabel={compact ? 'Enquire on WhatsApp' : 'WhatsApp'}
        />
        <button
          type="button"
          className="text-link copy-inquiry"
          onClick={copyMessage}
        >
          Copy trip details
        </button>
        {showMessage && (
          <label className="form-label">
            Copy this message into your chat
            <textarea
              readOnly
              value={message}
              rows={7}
              onFocus={(event) => event.target.select()}
            />
          </label>
        )}
      </form>
      {compact ? (
        <div className="activity-inquiry-benefits">
          <div>
            <Icon name="circleCheck" size={22} />
            <span>
              <strong>Make it your own</strong>
              <small>Discuss your dates, group and itinerary.</small>
            </span>
          </div>
          <div>
            <Icon name="headset" size={22} />
            <span>
              <strong>Talk directly with our team</strong>
              <PhoneLink />
            </span>
          </div>
        </div>
      ) : (
        <PhoneLink />
      )}
      <small className="inquiry-note">
        Prices and itineraries are indicative. Final details are agreed directly
        with our team.
      </small>
    </aside>
  )
}
