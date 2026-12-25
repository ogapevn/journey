import { useTravel } from '../context/useTravel'
import Icon from './Icon'

export default function ActivityOptions({
  product,
  detail,
  options,
  selected,
  onSelect,
  cruiseType,
  onCruiseChange,
}) {
  const { money } = useTravel()
  const rooms = product.category === 'hotels'
  return (
    <section
      className="activity-options activity-section"
      id="activity-options"
      aria-labelledby="activity-options-heading"
    >
      <h2 id="activity-options-heading">
        {rooms ? 'Choose your stay' : 'Choose your experience'}
      </h2>
      <p>
        Find the option that suits your trip, then talk to our team about the
        details.
      </p>
      {product.category === 'cruises' && detail.hasReferenceDetail && (
        <div
          className="activity-format-tabs"
          role="group"
          aria-label="Cruise format"
        >
          <button
            type="button"
            className={cruiseType === 'overnight' ? 'active' : ''}
            aria-pressed={cruiseType === 'overnight'}
            onClick={() => onCruiseChange('overnight')}
            aria-label="Overnight (2D1N)"
          >
            Overnight (2D1N)<small>From {money(detail.options[0].price)}</small>
          </button>
          <button
            type="button"
            className={cruiseType === 'day' ? 'active' : ''}
            aria-pressed={cruiseType === 'day'}
            onClick={() => onCruiseChange('day')}
            aria-label="Day Cruise (6h)"
          >
            Day Cruise (6h)<small>From {money(detail.options[2].price)}</small>
          </button>
        </div>
      )}
      <div className="activity-options-list">
        {options.map((option) => (
          <article
            className={`activity-option ${rooms ? 'room-card' : 'option-card'} ${selected?.id === option.id ? 'activity-option-selected' : ''}`}
            key={option.id}
          >
            <div>
              <h3>{option.name}</h3>
              <p>{option.description || product.description}</p>
              <span className="activity-option-note">
                <Icon name="headset" size={16} />
                Personalised advice before you confirm
              </span>
            </div>
            <div className="activity-option-action">
              <div>
                <small>Guide price from</small>
                <strong>{money(option.price)}</strong>
                <span>{option.unit}</span>
              </div>
              <button
                type="button"
                className="activity-button activity-button-outline"
                onClick={() => onSelect(option)}
                aria-pressed={selected?.id === option.id}
              >
                {rooms ? 'Ask about this room' : 'Ask about this option'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
