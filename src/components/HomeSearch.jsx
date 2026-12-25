import { useId, useState } from 'react'
import { homeDestinations } from '../data/home'
import { navigate } from '../hooks/useRoute'
import { formatDate, today } from '../lib/booking'
import Icon from './Icon'
import { TravelersPicker } from './SearchForm'
import { Button, Modal } from './ui'

export default function HomeSearch() {
  const suggestionsId = useId()
  const [query, setQuery] = useState('')
  const [date, setDate] = useState('')
  const [travelers, setTravelers] = useState(2)
  const [travelersChosen, setTravelersChosen] = useState(false)
  const [picker, setPicker] = useState(null)

  function search(event) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (date) params.set('date', date)
    if (travelersChosen) params.set('adults', String(travelers))
    navigate(`/search${params.size ? `?${params}` : ''}`)
  }

  return (
    <>
      <form className="home-search" role="search" onSubmit={search}>
        <label className="home-search-query">
          <Icon name="search" size={22} />
          <input
            type="search"
            aria-label="Find places and things to do"
            placeholder="Find places and things to do"
            maxLength={120}
            value={query}
            list={suggestionsId}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <button
          className="home-search-preference"
          type="button"
          onClick={() => setPicker('date')}
        >
          <Icon name="calendar" />
          <span>
            {date ? formatDate(date, { year: undefined }) : 'Choose dates'}
          </span>
        </button>
        <button
          className="home-search-preference home-search-travelers"
          type="button"
          onClick={() => setPicker('travelers')}
        >
          <Icon name="users" />
          <span>
            {travelersChosen ? `${travelers} travelers` : 'Travelers'}
          </span>
        </button>
        <Button type="submit">Search</Button>
        <datalist id={suggestionsId}>
          {homeDestinations.map(({ name }) => (
            <option key={name} value={name} />
          ))}
        </datalist>
      </form>
      {picker === 'date' && (
        <Modal
          title="Your preferred travel date"
          onClose={() => setPicker(null)}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault()
              setPicker(null)
            }}
          >
            <p className="fine-print">
              Share a preferred date for your trip enquiry.
            </p>
            <label className="form-label">
              Preferred travel date
              <input
                type="date"
                value={date}
                min={today()}
                max="2100-12-31"
                onChange={(event) => setDate(event.target.value)}
              />
            </label>
            <Button type="submit" className="full-width">
              Done
            </Button>
          </form>
        </Modal>
      )}
      {picker === 'travelers' && (
        <TravelersPicker
          value={travelers}
          onChange={setTravelers}
          onClose={() => {
            setTravelersChosen(true)
            setPicker(null)
          }}
        />
      )}
    </>
  )
}
