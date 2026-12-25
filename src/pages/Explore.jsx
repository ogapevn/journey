import { useState } from 'react'
import { allProducts, categories, destinations } from '../data/catalog'
import { normalize, matchesSearch } from '../lib/booking'
import Link from '../components/Link'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'
import { Breadcrumbs, Button } from '../components/ui'

export default function Explore({ slug }) {
  const [category, setCategory] = useState('all')
  const destination = destinations.find(
    (item) => normalize(item.name).replaceAll(' ', '-') === slug,
  )
  if (destination) {
    const items = allProducts.filter(
      (product) =>
        matchesSearch(product, destination.name) &&
        (category === 'all' || category === product.category),
    )
    return (
      <main id="main">
        <section className="destination-hero">
          <img src={destination.image} alt={destination.name} />
          <div />
          <div className="container">
            <span className="eyebrow">A little closer to Vietnam</span>
            <h1>Fall in love with {destination.name}</h1>
            <p>{destination.description}</p>
          </div>
        </section>
        <div className="container utility-page destination-content">
          <Breadcrumbs
            items={[
              { label: 'Explore Vietnam', href: '/destinations' },
              { label: destination.name },
            ]}
          />
          <div className="section-heading">
            <h2>Make it a {destination.name} kind of day</h2>
          </div>
          <div className="search-category-pills">
            <button
              className={`button button-outline ${category === 'all' ? 'selected' : ''}`}
              onClick={() => setCategory('all')}
            >
              All experiences
            </button>
            {categories.map((item) => (
              <button
                key={item.id}
                className={`button button-outline ${category === item.id ? 'selected' : ''}`}
                onClick={() => setCategory(item.id)}
              >
                <Icon name={item.icon} size={17} />
                {item.label}
              </button>
            ))}
          </div>
          {items.length ? (
            <div className="product-grid">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="info-tile centered">
              <h3>More adventures are on their way</h3>
              <p>Explore all the experiences we have in {destination.name}.</p>
              <Button onClick={() => setCategory('all')} variant="outline">
                Show all experiences
              </Button>
            </div>
          )}
          <div className="centered section-space">
            <Button href="/destinations" variant="outline">
              Discover more of Vietnam
              <Icon name="arrow" size={17} />
            </Button>
          </div>
        </div>
      </main>
    )
  }
  return (
    <main id="main" className="container utility-page">
      <Breadcrumbs items={[{ label: 'Explore Vietnam' }]} />
      <div className="page-intro">
        <span className="eyebrow">Extraordinary is closer than you think</span>
        <h1>One Vietnam. Endless possibilities.</h1>
        <p>
          From misty peaks to sun-kissed islands, find a place that stays with
          you.
        </p>
      </div>
      <div className="destination-grid">
        {destinations.map((item) => (
          <Link
            className="destination-tile"
            key={item.name}
            href={`/destinations/${normalize(item.name).replaceAll(' ', '-')}`}
          >
            <img src={item.image} alt={item.name} loading="lazy" />
            <div>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
            </div>
            <span className="destination-arrow">
              <Icon name="arrow" />
            </span>
          </Link>
        ))}
      </div>
      <section className="explore-cta">
        <Icon name="compass" size={32} />
        <h2>Follow your curiosity</h2>
        <p>Some of the best plans start with “what if?”</p>
        <Button href="/search">
          Explore every experience
          <Icon name="arrow" size={18} />
        </Button>
      </section>
    </main>
  )
}
