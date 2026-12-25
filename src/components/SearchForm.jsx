import { useId, useState } from 'react'
import { categoryById, destinations } from '../data/catalog'
import { navigate } from '../hooks/useRoute'
import { formatDate, today } from '../lib/booking'
import Icon from './Icon'
import { Button, Counter, Modal } from './ui'

export function DateField({
  label,
  value,
  onChange,
  min = today(),
  icon = 'calendar',
  required = true,
}) {
  return (
    <label className="search-field date-field">
      <Icon name={icon} />
      <span className="field-content">
        <span className="field-label">{label}</span>
        <span className="field-value">{formatDate(value)}</span>
      </span>
      <input
        type="date"
        aria-label={label}
        value={value}
        min={min}
        max="2100-12-31"
        required={required}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}

export function TravelersPicker({
  value,
  rooms,
  onChange,
  onRoomsChange,
  onClose,
  hotels = false,
}) {
  return (
    <Modal
      title={hotels ? 'Guests & rooms' : 'Who’s coming along?'}
      onClose={onClose}
    >
      <Counter
        label={hotels ? 'Adults' : 'Travelers'}
        description="Ages 12 and above"
        value={value}
        onChange={onChange}
      />
      {hotels && (
        <Counter
          label="Rooms"
          description="Find the right space for your stay"
          value={rooms}
          max={10}
          onChange={onRoomsChange}
        />
      )}
      <p className="fine-print">
        Contact us about children or special accessibility requirements.
      </p>
      <Button className="full-width" onClick={onClose}>
        Done
      </Button>
    </Modal>
  )
}

export default function SearchForm({
  category = 'hotels',
  hero = false,
  initial = {},
  compact = false,
  collection,
}) {
  const id = useId()
  const [query, setQuery] = useState(initial.q || '')
  const config = categoryById(category)
  return (
    <form
      className={`catalogue-search ${hero ? 'hero-catalogue-search' : ''} ${compact ? 'catalogue-search-compact' : ''}`}
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        const params = new URLSearchParams()
        if (collection === 'tours') params.set('collection', collection)
        if (query.trim()) params.set('q', query.trim())
        navigate(
          `${hero ? '/search' : `/${category}`}${params.size ? `?${params}` : ''}`,
        )
      }}
    >
      <label className="catalogue-search-field">
        <Icon name={hero ? 'search' : 'pin'} size={22} />
        <span className="catalogue-query-content">
          <span className="field-label">
            {hero ? 'Where would you like to go?' : 'Destination or experience'}
          </span>
          <input
            type="search"
            value={query}
            maxLength={120}
            aria-label="Find places and things to do"
            placeholder="Hanoi, Ha Long Bay, Da Nang, Hoi An…"
            list={id}
            onChange={(event) => setQuery(event.target.value)}
          />
        </span>
      </label>
      <Button type="submit">
        {hero ? 'Explore experiences' : `Explore ${config.noun}`}
      </Button>
      <datalist id={id}>
        {destinations.map((destination) => (
          <option key={destination.name} value={destination.name} />
        ))}
      </datalist>
    </form>
  )
}
