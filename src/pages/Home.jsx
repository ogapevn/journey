import { useState } from 'react'
import { categories, hero, products } from '../data/catalog'
import Link from '../components/Link'
import { CategoryNav } from '../components/Layout'
import ProductCard from '../components/ProductCard'
import SearchForm from '../components/SearchForm'
import Icon from '../components/Icon'
import { Button } from '../components/ui'

const reasons = [
  {
    icon: 'compass',
    title: 'Experiences worth traveling for',
    description: 'Discover iconic sights and authentic local experiences.',
  },
  {
    icon: 'shield',
    title: 'Your itinerary, your way',
    description: 'Shape your dates, pace and experiences with our team.',
  },
  {
    icon: 'headset',
    title: 'Support when you need it',
    description:
      'Chat directly on WhatsApp or Zalo for personal travel advice.',
  },
]

export default function Home() {
  const [category, setCategory] = useState('hotels')
  return (
    <main id="main">
      <section className="hero">
        <img
          className="hero-image"
          src={hero}
          alt="Emerald waters and limestone karsts of Ha Long Bay, Vietnam"
          fetchPriority="high"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Your Vietnam journey, thoughtfully designed</h1>
          <p>Explore our travel ideas. Let’s shape an itinerary around you.</p>
          <SearchForm hero />
        </div>
      </section>
      <section
        className="container home-booking"
        aria-label="Find your next experience"
      >
        <CategoryNav active={category} onChange={setCategory} home />
        <SearchForm category={category} key={category} />
      </section>
      {categories.map((category) => (
        <section
          key={category.id}
          id={`section-${category.id}`}
          className="container home-section"
        >
          <div className="section-heading">
            <h2>{category.label}</h2>
            <Link href={`/${category.id}`} className="text-link">
              View all
              <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div className="product-grid">
            {products
              .filter((product) => product.category === category.id)
              .map((product) => (
                <ProductCard product={product} key={product.id} />
              ))}
          </div>
        </section>
      ))}
      <section className="why-section">
        <div className="container">
          <h2>Why plan with VietJourney?</h2>
          <div className="why-grid">
            {reasons.map((reason) => (
              <div key={reason.icon}>
                <span className="reason-icon">
                  <Icon name={reason.icon} size={23} />
                </span>
                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container trip-contact-banner">
        <div>
          <span className="eyebrow">A journey made for you</span>
          <h2>Have a trip in mind?</h2>
          <p>Tell us where you want to go. We’ll help with the details.</p>
        </div>
        <Button href="/contact">
          Let’s plan your trip
          <Icon name="arrow" size={18} />
        </Button>
      </section>
    </main>
  )
}
