import { hero } from '../data/catalog'
import {
  adventures,
  homeServices,
  homeDestinations,
  interests,
} from '../data/home'
import Link from '../components/Link'
import HomeSearch from '../components/HomeSearch'
import Icon from '../components/Icon'

const reasons = [
  {
    icon: 'compass',
    title: 'Experiences worth traveling for',
    description: 'Discover iconic sights and authentic local experiences.',
  },
  {
    icon: 'shield',
    title: 'Plan with confidence',
    description: 'Find clear activity details and helpful local advice.',
  },
  {
    icon: 'headset',
    title: 'Support when you need it',
    description: 'Get help planning your experiences on WhatsApp or Zalo.',
  },
]

export default function Home() {
  return (
    <main id="main" className="home-showcase">
      <section className="home-hero">
        <img
          className="home-hero-image"
          src={hero}
          alt="Emerald waters and limestone karsts of Ha Long Bay, Vietnam"
          fetchPriority="high"
          width="1440"
          height="540"
        />
        <div className="home-hero-content">
          <h1>Experiences worth traveling for</h1>
          <p>Discover unforgettable things to do across Vietnam.</p>
          <HomeSearch />
        </div>
      </section>
      <div className="container home-sections">
        <section
          className="home-destinations"
          aria-labelledby="home-destinations-title"
        >
          <h2 id="home-destinations-title">
            Things to do wherever you’re going
          </h2>
          <div className="home-destination-grid">
            {homeDestinations.map((destination) => (
              <Link
                className="home-destination-card"
                key={destination.slug}
                href={`/destinations/${destination.slug}`}
              >
                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                  width="450"
                  height="600"
                />
                <div>
                  <h3>{destination.name}</h3>
                  <span>{destination.activities} activities</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section
          className="home-experiences"
          aria-labelledby="home-experiences-title"
        >
          <h2 id="home-experiences-title">We provide services</h2>
          <div className="home-service-grid">
            {homeServices.map((service) => (
              <Link
                key={service.id}
                href={service.href}
                className="home-service-card"
              >
                <img
                  src={service.image}
                  alt={service.alt}
                  width="640"
                  height="480"
                  loading="lazy"
                />
                <div className="home-service-content">
                  <span className="home-service-icon">
                    <Icon name={service.icon} size={22} />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="home-service-more">
                    Explore
                    <Icon name="arrow" size={18} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section
          className="home-interests"
          aria-labelledby="home-interests-title"
        >
          <h2 id="home-interests-title">Explore by interest</h2>
          <div className="home-interest-options">
            {interests.map((item, index) => (
              <Link
                key={item.id}
                href={`/search?${new URLSearchParams({ collection: 'tours', interest: item.id })}`}
                className={index === 0 ? 'is-highlighted' : ''}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </section>
        <section
          className="home-adventures"
          aria-labelledby="home-adventures-title"
        >
          <h2 id="home-adventures-title">
            Adventures to plan your trip around
          </h2>
          <div className="home-adventure-grid">
            {adventures.map((adventure) => (
              <Link
                className="home-adventure-card"
                key={adventure.title}
                href={`/contact?${new URLSearchParams({ destination: adventure.title })}`}
              >
                {adventure.image && (
                  <img
                    src={adventure.image}
                    alt={adventure.alt}
                    loading="lazy"
                    width="960"
                    height="600"
                  />
                )}
                <div>
                  <span>{adventure.region}</span>
                  <h3>{adventure.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <section className="home-why">
        <div className="container">
          <h2>Why plan with VietJourney?</h2>
          <div className="home-reason-grid">
            {reasons.map((reason) => (
              <div key={reason.icon}>
                <span className="home-reason-icon">
                  <Icon name={reason.icon} size={23} />
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
