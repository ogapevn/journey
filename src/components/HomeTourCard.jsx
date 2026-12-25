import { productUrl } from '../data/catalog'
import Icon from './Icon'
import Link from './Link'
import { SaveButton } from './ProductCard'

export default function HomeTourCard({ product }) {
  return (
    <article className="home-tour-card">
      <div className="home-tour-photo">
        <Link
          href={productUrl(product)}
          aria-label={`View ${product.title}`}
          tabIndex={-1}
        >
          <img
            src={product.image}
            alt={product.alt}
            width="640"
            height="480"
            loading="lazy"
          />
        </Link>
        {product.badge && (
          <span
            className={`home-tour-badge ${product.badge === 'Popular choice' ? 'home-tour-badge-warm' : ''}`}
          >
            {product.badge}
          </span>
        )}
        <SaveButton product={product} />
      </div>
      <div className="home-tour-content">
        <span className="home-tour-location">{product.location}</span>
        <h3>
          <Link href={productUrl(product)}>{product.title}</Link>
        </h3>
        <p>{product.description}</p>
        <div className="home-tour-bottom">
          <div
            className="home-tour-rating"
            aria-label={`Sample rating ${product.rating} out of 5, ${product.reviews.toLocaleString('en-US')} sample reviews`}
          >
            <Icon name="star" filled size={16} />
            <strong>{product.rating.toFixed(1)}</strong>
            <span>({product.reviews.toLocaleString('en-US')})</span>
          </div>
        </div>
      </div>
    </article>
  )
}
