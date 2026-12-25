import { categoryById, getCardPresentation, productUrl } from '../data/catalog'
import { useTravel } from '../context/useTravel'
import Link from './Link'
import { useRoute } from '../hooks/useRoute'
import Icon from './Icon'
import { Button } from './ui'

export function SaveButton({ product, label = false }) {
  const { wishlist, dispatch, notify } = useTravel()
  const saved = wishlist.includes(product.id)
  return (
    <button
      type="button"
      className={`${label ? 'button button-outline save-with-label' : 'save-button'} ${saved ? 'saved' : ''}`}
      aria-label={`${saved ? 'Remove' : 'Save'} ${product.title} ${saved ? 'from' : 'to'} wishlist`}
      aria-pressed={saved}
      onClick={() => {
        dispatch({ type: 'wishlist', id: product.id })
        notify(
          saved ? 'Removed from your wishlist.' : 'Saved to your wishlist.',
        )
      }}
    >
      <Icon name="heart" filled={saved} size={20} />
      {label && (saved ? 'Saved' : 'Save')}
    </button>
  )
}

export default function ProductCard({ product, list = false }) {
  const { money } = useTravel()
  const { params } = useRoute()
  const bookingParams = new URLSearchParams()
  for (const name of ['date', 'endDate', 'adults', 'rooms'])
    if (params.has(name)) bookingParams.set(name, params.get(name))
  const href =
    productUrl(product) + (bookingParams.size ? `?${bookingParams}` : '')
  const config = categoryById(product.category)
  const desktop = getCardPresentation(product, { list })
  const mobile = getCardPresentation(product, { list, mobile: true })
  const desktopParagraphs = desktop?.paragraphs || [product.description]
  const mobileParagraphs = mobile?.paragraphs || [product.description]
  return (
    <article
      className={`product-card ${list ? 'product-card-list' : ''}`}
      data-image-layout={
        product.imageHeight > product.imageWidth ? 'portrait' : 'landscape'
      }
    >
      <div className="card-image">
        <Link href={href} aria-label={`View ${product.title}`} tabIndex={-1}>
          <img
            src={product.image}
            alt={product.alt}
            width="640"
            height="480"
            loading="lazy"
          />
        </Link>
        <SaveButton product={product} />
      </div>
      <div className="card-content">
        <div className="card-meta">
          <span>
            <span className="desktop-copy">
              {desktop?.location || product.location}
            </span>
            <span className="mobile-only">
              {mobile?.location || product.location}
            </span>
          </span>
          {product.classification && (
            <span>{desktop?.classification || product.classification}</span>
          )}
        </div>
        <h3>
          <Link href={href}>
            <span className="desktop-copy">
              {desktop?.title || product.title}
            </span>
            <span className="mobile-only">
              {mobile?.title || product.title}
            </span>
          </Link>
        </h3>
        <div className="card-descriptions desktop-copy">
          {desktopParagraphs.map((paragraph) => (
            <p className="card-description" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="card-descriptions mobile-only">
          {mobileParagraphs.map((paragraph) => (
            <p className="card-description" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="card-bottom">
          <span className="card-guide-note">
            <Icon name="compass" size={16} />
            Make it your own
          </span>
          <div className="card-price-action">
            {list && (
              <span className="card-cancellation">
                <Icon name="compass" size={16} />
                Personalised itinerary
              </span>
            )}
            <div className="card-price">
              <small className="guide-price-label">Guide price from</small>
              <strong>{money(product.price)}</strong>
              <span className="desktop-copy">{product.unit}</span>
              <span className="mobile-only">
                {' '}
                /{' '}
                {product.unit === 'per room / night'
                  ? 'night'
                  : product.unit.replace('per ', '')}
              </span>
            </div>
            <Button href={href} className="button-small">
              {config.action}
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}
