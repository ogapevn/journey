import { useTravel } from '../context/useTravel'
import Icon from './Icon'
import { Button } from './ui'

export default function ExperienceContent({
  product,
  detail,
  cruiseType,
  setCruiseType,
  options,
  selected,
  selectOption,
}) {
  const { money } = useTravel()
  const category = product.category
  const title =
    category === 'cruises'
      ? 'Cruise ideas'
      : category === 'transportation'
        ? 'Vehicle options'
        : 'Ticket options'
  return (
    <>
      <section className="content-panel options-panel" id="options">
        <div className="options-heading">
          <div>
            <h2>
              <span className="desktop-copy">{title}</span>
              <span className="mobile-only">
                {category === 'cruises'
                  ? 'Cruise ideas'
                  : category === 'transportation'
                    ? 'Vehicle options'
                    : 'Ticket options'}
              </span>
            </h2>
            {category === 'cruises' && (
              <p className="fine-print">
                Explore overnight cabin stays or a same-day bay excursion
              </p>
            )}
          </div>
          {category === 'cruises' && (
            <div className="cruise-tabs">
              <button
                className={cruiseType === 'overnight' ? 'active' : ''}
                onClick={() => setCruiseType('overnight')}
                aria-label="Overnight (2D1N)"
              >
                Overnight (2D1N)
                <small>From {money(detail.options[0].price)}</small>
              </button>
              <button
                className={cruiseType === 'day' ? 'active' : ''}
                onClick={() => setCruiseType('day')}
                aria-label="Day Cruise (6h)"
              >
                Day Cruise (6h)
                <small>From {money(detail.options[2].price)}</small>
              </button>
            </div>
          )}
        </div>
        {options.map((option, index) => (
          <article
            className={`option-card ${selected.id === option.id ? 'selected-option' : ''}`}
            key={option.id}
          >
            <div>
              <h3>
                <span className="desktop-copy">{option.name}</span>
                <span className="mobile-only">
                  {option.name
                    .replace('Round-Trip ', '')
                    .replace('International ', '')
                    .replace(' (Fortuner / Innova)', '')}
                </span>
                {category === 'cruises' &&
                  cruiseType === 'overnight' &&
                  index === 0 && (
                    <span className="badge desktop-copy">Private balcony</span>
                  )}
                {category === 'transportation' && (
                  <span className="badge">
                    {index === 2 ? 'Shared' : 'Private'}
                  </span>
                )}
              </h3>
              <p className="desktop-copy">{option.description}</p>
              <p className="mobile-only">
                {category === 'transportation'
                  ? index === 2
                    ? 'Hourly 07:00 – 22:00 · 1 suitcase'
                    : option.description
                        .split(' · ')
                        .slice(0, 2)
                        .join(' · ')
                        .replace('standard ', '')
                  : category === 'cruises'
                    ? '36 m² · Private balcony · All 4 meals & kayaking included'
                    : index === 0
                      ? 'Golden Bridge, French Village & Fantasy Park'
                      : 'Includes 70+ dish international buffet'}
              </p>
            </div>
            <div className="option-price">
              <div>
                <strong>{money(option.price)}</strong>
                <small>{option.unit}</small>
              </div>
              <Button
                variant={selected.id === option.id ? 'primary' : 'outline'}
                className="button-small"
                onClick={() => selectOption(option)}
                aria-pressed={selected.id === option.id}
              >
                Ask about this option
              </Button>
            </div>
          </article>
        ))}
      </section>
      <section className="content-panel mobile-only mobile-experience-info">
        <h2>
          {category === 'cruises'
            ? 'Itinerary & inclusions'
            : category === 'transportation'
              ? 'Airport Meet & Greet'
              : 'Visitor information'}
        </h2>
        <p>
          {category === 'cruises'
            ? 'Day 1: Board at Tuan Chau Pier, cruise Lan Ha Bay, kayak at Ba Trai Dao, sunset cooking class & dinner. Day 2: Morning Tai Chi, Dark & Bright Cave bamboo boat, brunch & disembark at 11:30.'
            : category === 'transportation'
              ? 'Driver waits at Arrivals with a VietJourney sign. Up to 90 minutes free waiting time for flight delays. All tolls and parking fees included.'
              : 'Open 08:00 – 22:00 daily. Scan your mobile QR code directly at the Ba Na Hills cable car turnstiles. Children under 1.0m enter free.'}
        </p>
      </section>
      {category === 'cruises' && (
        <>
          <section className="content-panel">
            <h2>Highlights & sailing route</h2>
            <ul className="check-grid">
              {detail.sections[1].items.map((item) => (
                <li key={item}>
                  <Icon name="circleCheck" size={18} />
                  {item.replace('check_circle ', '')}
                </li>
              ))}
            </ul>
            <p className="sailing-route">
              <Icon name="boat" />
              Tuan Chau Marina → Trung Trang Cave (Cat Ba) → Ba Trai Dao Beach →
              Dark & Bright Cave → Tuan Chau
            </p>
          </section>
          <section className="content-panel">
            <h2>Itinerary</h2>
            {detail.sections[2].paragraphs.map((paragraph, index) => (
              <div className="info-tile" key={paragraph}>
                <h3>
                  {index === 0
                    ? 'Day 1 · Boarding, Lan Ha Bay & Sunset'
                    : 'Day 2 · Morning Tai Chi, Cave Exploration & Return'}
                </h3>
                <p>{paragraph}</p>
              </div>
            ))}
          </section>
          <section className="content-panel inclusions">
            <div>
              <h2>What's included</h2>
              <ul>
                {[
                  'Luxury en-suite cabin with ocean balcony',
                  'All meals onboard (1 lunch, 1 dinner, 1 breakfast, 1 brunch)',
                  'Bay sightseeing fees & kayaking equipment',
                ].map((text) => (
                  <li key={text}>
                    <Icon name="check" size={18} className="success" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Not included</h2>
              <ul>
                {[
                  'Drinks ordered at the bar & spa treatments',
                  'Hanoi limousine shuttle (optional add-on)',
                ].map((text) => (
                  <li key={text}>
                    <Icon name="close" size={18} />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}
      {category === 'transportation' && (
        <section className="content-panel">
          <h2>Pickup & baggage details</h2>
          <div className="info-grid">
            {detail.sections[1].paragraphs.map((paragraph, index) => (
              <div className="info-tile" key={paragraph}>
                <h3>
                  <Icon name={index === 0 ? 'airport' : 'luggage'} />
                  {index === 0
                    ? 'Airport Meet & Greet'
                    : 'Baggage & Child Seats'}
                </h3>
                <p>{paragraph}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {category === 'attractions' && (
        <section className="content-panel">
          <h2>What to expect</h2>
          <p>
            {product.id === 'sun-world-ba-na-hills'
              ? detail.sections[1].paragraphs[0]
              : detail.about}
          </p>
          <div className="visitor-info">
            <div>
              <small>Opening hours</small>
              <strong>08:00 – 22:00 daily</strong>
            </div>
            <div>
              <small>Entry method</small>
              <strong>
                {product.id === 'sun-world-ba-na-hills'
                  ? 'Scan QR at cable car gate'
                  : 'Mobile ticket at entrance'}
              </strong>
            </div>
            <div>
              <small>Child policy</small>
              <strong>
                {product.id === 'sun-world-ba-na-hills'
                  ? 'Free under 1.0m height'
                  : 'Contact us for details'}
              </strong>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
