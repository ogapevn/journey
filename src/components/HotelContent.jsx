import { useTravel } from '../context/useTravel'
import Icon from './Icon'
import { Button } from './ui'

export default function HotelContent({
  product,
  detail,
  options,
  selected,
  selectOption,
}) {
  const { money } = useTravel()
  return (
    <>
      <section className="content-panel about-property">
        <h2>About this property</h2>
        <p>{detail.about}</p>
        <div className="property-highlights">
          {[
            { icon: 'sun', name: 'Private Bay', text: '700m secluded beach' },
            {
              icon: 'food',
              name: 'Daily Breakfast',
              text: 'Included at Citron',
            },
            {
              icon: 'shuttle',
              name: 'Airport Transfer',
              text: '30 min from Da Nang (DAD)',
            },
          ].map((item) => (
            <div key={item.name}>
              <span className="reason-icon">
                <Icon name={item.icon} />
              </span>
              <div>
                <strong>{item.name}</strong>
                <small>{item.text}</small>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="content-panel">
        <h2>Popular amenities</h2>
        <div className="amenities">
          {[
            ['pool', 'Infinity & lap pools'],
            ['spa', 'Mi Sol Spa & wellness'],
            ['wifi', 'Free high-speed Wi-Fi'],
            ['fitness', '24-hour fitness studio'],
            ['kayak', 'Complimentary kayaks'],
            ['family', 'Planet Trekkers kids club'],
          ].map(([icon, name]) => (
            <span key={name}>
              <Icon name={icon} />
              {name}
            </span>
          ))}
        </div>
      </section>
      <section className="room-section" id="options">
        <div className="room-section-heading">
          <h2>Room ideas</h2>
        </div>
        {options.map((option, index) => (
          <article
            className={`room-card ${selected.id === option.id ? 'chosen-room' : ''}`}
            key={option.id}
          >
            <div className="room-image">
              <img src={option.image || product.image} alt={option.name} />
              {index === 0 && (
                <span className="image-badge light-badge">Room idea</span>
              )}
            </div>
            <div className="room-content">
              <h3>{option.name}</h3>
              <div className="room-features desktop-copy">
                <span>
                  <Icon name="users" size={16} />
                  {index === 0 ? 'Max 2 adults · 1 child' : 'Max 3 adults'}
                </span>
                <span>
                  <Icon name="bed" size={16} />
                  {index === 0
                    ? '1 King bed or 2 Twin beds'
                    : '1 King bed + sofa bed'}
                </span>
                <span>
                  <Icon name="area" size={16} />
                  {index === 0
                    ? '70 m² · Ocean terrace'
                    : '90 m² · Club benefits'}
                </span>
              </div>
              <p className="fine-print mobile-only">
                {index === 0
                  ? '70 m² · 1 King bed · Max 2 adults'
                  : '90 m² · 1 King bed · Club Lounge access'}
              </p>
              <span className="success desktop-room-success">
                <Icon name="circleCheck" size={15} />
                {index === 0
                  ? 'Breakfast included for 2 guests'
                  : 'Breakfast, afternoon tea & evening cocktails'}
              </span>
              <span className="success mobile-room-success">
                <Icon name="circleCheck" size={16} />
                {index === 0 ? 'Breakfast included' : 'All-day Club dining'}
              </span>
              <div className="room-price">
                <div>
                  <small className="desktop-copy">
                    Guide price per room / night
                  </small>
                  <div className="room-price-values">
                    <strong>{money(option.price)}</strong>
                  </div>
                  <small className="mobile-only room-mobile-unit">
                    per night
                  </small>
                </div>
                <Button
                  className="button-small"
                  variant={selected.id === option.id ? 'primary' : 'outline'}
                  onClick={() => selectOption(option)}
                  aria-pressed={selected.id === option.id}
                >
                  Ask about this room
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="content-panel mobile-only mobile-experience-info">
        <h2>Amenities & policies</h2>
        <p>
          Private 700m bay, infinity pools, Mi Sol Spa, complimentary kayaks,
          and 24-hour fitness studio. Check-in from 15:00 · Check-out until
          12:00.
        </p>
      </section>
      <section className="content-panel">
        <h2>Location & house policies</h2>
        <div className="location-policies">
          <div className="location-picture">
            <img
              src={detail.images[1]}
              alt="Son Tra Peninsula Da Nang map preview"
              loading="lazy"
            />
            <span>
              <Icon name="pin" size={15} />
              {product.id.startsWith('intercontinental')
                ? 'Bai Bac, Son Tra Peninsula'
                : product.location}
            </span>
          </div>
          <dl>
            <div>
              <dt>Check-in</dt>
              <dd>From 15:00</dd>
            </div>
            <div>
              <dt>Check-out</dt>
              <dd>Until 12:00</dd>
            </div>
            <div>
              <dt>Da Nang Airport (DAD)</dt>
              <dd>19 km (30 min drive)</dd>
            </div>
            <div>
              <dt>Hoi An Ancient Town</dt>
              <dd>38 km (50 min drive)</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  )
}
