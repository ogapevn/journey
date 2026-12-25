import { useState } from 'react'
import ActivityGallery from '../components/ActivityGallery'
import ActivityOptions from '../components/ActivityOptions'
import InquiryPanel from '../components/InquiryPanel'
import ProductCard, { SaveButton } from '../components/ProductCard'
import {
  allProducts,
  categoryById,
  getDetail,
  productUrl,
} from '../data/catalog'
import { getActivityContent } from '../data/activity'
import { contactDetails } from '../data/contact'
import { useTravel } from '../context/useTravel'
import Icon from '../components/Icon'
import Link from '../components/Link'
import { PhoneLink } from '../components/ContactChannels'
import { Button, Modal } from '../components/ui'

function Description({ paragraphs }) {
  const [expanded, setExpanded] = useState(false)
  const expandable = paragraphs.length > 1 || paragraphs.join(' ').length > 420
  return (
    <section
      className="activity-section activity-description"
      id="activity-description"
    >
      <h2>Full description</h2>
      <div
        id="activity-description-copy"
        className={
          expandable && !expanded ? 'activity-description-collapsed' : ''
        }
      >
        {paragraphs.map((text, index) => (
          <p key={`${index}-${text.slice(0, 20)}`}>{text}</p>
        ))}
      </div>
      {expandable && (
        <button
          type="button"
          className="activity-text-button"
          aria-expanded={expanded}
          aria-controls="activity-description-copy"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Show less' : 'Read more'}
          <Icon name="down" size={18} />
        </button>
      )}
    </section>
  )
}

export default function Detail({ product }) {
  const detail = getDetail(product)
  const config = categoryById(product.category)
  const { money, notify } = useTravel()
  const [cruiseType, setCruiseType] = useState(
    product.cruiseFormat || 'overnight',
  )
  const [selected, setSelected] = useState(
    detail.options[
      detail.hasReferenceDetail && product.cruiseFormat === 'day' ? 2 : 0
    ],
  )
  const [galleryIndex, setGalleryIndex] = useState(null)
  const [shareOpen, setShareOpen] = useState(false)
  const content = getActivityContent(product, detail, cruiseType)
  const options =
    product.category === 'cruises' && detail.hasReferenceDetail
      ? detail.options.slice(
          cruiseType === 'overnight' ? 0 : 2,
          cruiseType === 'overnight' ? 2 : 4,
        )
      : detail.options
  const related = allProducts
    .filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 4)
  function setCruise(type) {
    setCruiseType(type)
    setSelected(detail.options[type === 'day' ? 2 : 0])
  }
  function selectOption(option) {
    setSelected(option)
    document.getElementById('inquiry')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    })
  }
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        new URL(productUrl(product), window.location.origin).href,
      )
      notify('Link copied. Share a little adventure!')
      setShareOpen(false)
    } catch {
      notify('Copy the link from the field to share this experience.')
    }
  }
  const facts = [
    {
      icon: 'available',
      title: 'Flexible trip planning',
      description: 'Discuss your dates and preferred itinerary with our team.',
    },
    {
      icon: 'clock',
      title: `Duration: ${content.duration}`,
      description: 'We’ll confirm the schedule for your chosen option.',
    },
    {
      icon: 'users',
      title: 'Your group, your pace',
      description:
        'Tell us who’s coming and what you would like to experience.',
    },
    {
      icon: 'pin',
      title: 'Meeting point & pickup',
      description: content.meeting.name,
    },
  ]
  return (
    <main
      id="main"
      className={`activity-detail activity-detail-${product.category}`}
    >
      <div className="activity-wrap">
        <div className="activity-heading">
          <span className="activity-eyebrow">
            <Icon name="compass" size={17} />
            VietJourney experiences
          </span>
          <h1>{detail.title}</h1>
          <div className="activity-heading-bottom">
            <div className="activity-metadata">
              <span className="activity-type-badge">Customisable</span>
              <Link href={`/${config.id}`}>{config.label}</Link>
              <span className="activity-meta-dot">·</span>
              <Link
                href={`/search?${new URLSearchParams({ q: product.location.split(' · ')[0] })}`}
              >
                {product.location}
              </Link>
              <span className="activity-provider">
                Your trip advisor: <Link href="/about">VietJourney</Link>
              </span>
            </div>
            <div className="activity-actions">
              <SaveButton product={product} label />
              <Button variant="outline" onClick={() => setShareOpen(true)}>
                <Icon name="share" size={18} />
                Share
              </Button>
            </div>
          </div>
        </div>
        <div className="activity-columns">
          <div className="activity-story">
            <ActivityGallery
              images={detail.images}
              title={detail.title}
              onOpen={setGalleryIndex}
            />
            <p className="activity-lead">{content.intro}</p>
            <section
              className="activity-section activity-about"
              id="activity-overview"
            >
              <h2>About this activity</h2>
              <ul className="activity-facts">
                {facts.map((fact) => (
                  <li key={fact.title}>
                    <Icon name={fact.icon} size={24} />
                    <div>
                      <h3>{fact.title}</h3>
                      <p>{fact.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
            {content.itinerary.length > 0 && (
              <section
                className="activity-section activity-itinerary"
                id="activity-itinerary"
              >
                <h2>Itinerary</h2>
                <div className="activity-itinerary-layout">
                  <ol className="activity-timeline">
                    {content.itinerary.map((step, index) => (
                      <li key={step.title}>
                        <span
                          className={`activity-timeline-icon ${index === 0 || index === content.itinerary.length - 1 ? 'activity-timeline-end' : ''}`}
                        >
                          <Icon name={step.icon} size={20} />
                        </span>
                        <div>
                          <h3>{step.title}</h3>
                          <p>{step.description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <a
                    className="activity-route-preview"
                    href="#activity-meeting"
                  >
                    <img
                      src={product.image}
                      loading="lazy"
                      alt={product.location}
                    />
                    <div>
                      <Icon name="pin" size={24} />
                      <strong>{product.location}</strong>
                      <span>
                        View meeting details
                        <Icon name="arrow" size={16} />
                      </span>
                    </div>
                  </a>
                </div>
                <p className="activity-reference-note">
                  <Icon name="info" size={16} />
                  For reference only. The final itinerary is confirmed with your
                  advisor.
                </p>
              </section>
            )}
            <section
              className="activity-section activity-highlights"
              id="activity-highlights"
            >
              <h2>Highlights</h2>
              <ul>
                {content.highlights.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </section>
            <Description paragraphs={content.description} />
            {(content.inclusions.length > 0 ||
              content.exclusions.length > 0) && (
              <section
                className="activity-section activity-inclusions"
                id="activity-includes"
              >
                <h2>Includes</h2>
                <ul>
                  {content.inclusions.map((text) => (
                    <li key={text}>
                      <Icon
                        name="check"
                        className="activity-included"
                        size={22}
                      />
                      <span>{text}</span>
                    </li>
                  ))}
                  {content.exclusions.map((text) => (
                    <li key={text}>
                      <Icon
                        name="close"
                        className="activity-excluded"
                        size={22}
                      />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <ActivityOptions
              product={product}
              detail={detail}
              options={options}
              selected={selected}
              onSelect={selectOption}
              cruiseType={cruiseType}
              onCruiseChange={setCruise}
            />
            <section
              className="activity-section activity-meeting"
              id="activity-meeting"
            >
              <h2>Meeting point</h2>
              <p>{content.meeting.description}</p>
              <div className="activity-meeting-location">
                <Icon name="pin" size={24} />
                <div>
                  <strong>{content.meeting.name}</strong>
                  <a
                    href={`https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: content.meeting.query })}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps
                    <Icon name="arrow" size={16} />
                  </a>
                </div>
              </div>
            </section>
            <section
              className="activity-section activity-important"
              id="activity-important"
            >
              <h2>Important information</h2>
              <h3>Know before you go</h3>
              <ul>
                {content.important.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </section>
            <section className="activity-section activity-questions">
              <h2>Questions about this experience</h2>
              {[
                [
                  'Can I personalise this itinerary?',
                  'Yes. Share your dates, group size and interests with our team to discuss an itinerary that suits your trip.',
                ],
                [
                  'Is the displayed price a final quote?',
                  'Prices are guides for planning. Our team will confirm the services, availability and personalised quote directly with you.',
                ],
                [
                  'How do I get in touch?',
                  `Choose WhatsApp or Zalo in the enquiry panel, or call ${contactDetails.phoneDisplay}. Your message can include this experience and the option you are interested in.`,
                ],
              ].map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <Icon name="down" size={20} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
          </div>
          <div className="activity-sidebar">
            <InquiryPanel product={product} selected={selected} compact />
          </div>
        </div>
        {related.length > 0 && (
          <section className="activity-related activity-section">
            <div className="activity-section-heading">
              <h2>You might also like…</h2>
              <Link href={`/${config.id}`}>
                View all
                <Icon name="arrow" size={18} />
              </Link>
            </div>
            <div className="activity-related-grid">
              {related.map((item) => (
                <ProductCard product={item} key={item.id} />
              ))}
            </div>
          </section>
        )}
        <section className="activity-advisor">
          <span className="activity-advisor-avatar">V</span>
          <div>
            <small>Your trip advisor</small>
            <h2>VietJourney</h2>
            <p>Tell us what you have in mind. Let’s plan it together.</p>
          </div>
          <PhoneLink />
          <a href="#inquiry" className="activity-button">
            Plan your trip
          </a>
        </section>
      </div>
      <div className="activity-mobile-bar">
        <div>
          <small>Guide price from</small>
          <strong>{money(selected?.price ?? product.price)}</strong>
        </div>
        <a className="activity-button" href="#inquiry">
          Contact us
        </a>
      </div>
      {shareOpen && (
        <Modal
          title="Share this experience"
          onClose={() => setShareOpen(false)}
        >
          <label className="form-label">
            Experience link
            <input
              readOnly
              value={new URL(productUrl(product), window.location.origin).href}
              onFocus={(event) => event.target.select()}
            />
          </label>
          <Button onClick={copyLink} className="full-width">
            Copy link
          </Button>
        </Modal>
      )}
      {galleryIndex !== null && (
        <Modal
          title={detail.title}
          className="gallery-modal"
          onKeyDown={(event) => {
            if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
            event.preventDefault()
            setGalleryIndex(
              (index) =>
                (index +
                  (event.key === 'ArrowRight' ? 1 : -1) +
                  detail.images.length) %
                detail.images.length,
            )
          }}
          onClose={() => setGalleryIndex(null)}
        >
          <div className="lightbox-image">
            <img
              src={detail.images[galleryIndex]}
              alt={`${detail.title}, view ${galleryIndex + 1}`}
            />
            <button
              className="icon-button lightbox-prev"
              aria-label="Previous photo"
              onClick={() =>
                setGalleryIndex(
                  (galleryIndex + detail.images.length - 1) %
                    detail.images.length,
                )
              }
            >
              <Icon name="chevron" />
            </button>
            <button
              className="icon-button lightbox-next"
              aria-label="Next photo"
              onClick={() =>
                setGalleryIndex((galleryIndex + 1) % detail.images.length)
              }
            >
              <Icon name="chevron" />
            </button>
          </div>
          <div className="gallery-thumbnails">
            {detail.images.map((image, index) => (
              <button
                key={image}
                className={index === galleryIndex ? 'active' : ''}
                aria-label={`Photo ${index + 1}`}
                aria-pressed={index === galleryIndex}
                onClick={() => setGalleryIndex(index)}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>
          <p className="fine-print centered">
            {galleryIndex + 1} of {detail.images.length}
          </p>
        </Modal>
      )}
    </main>
  )
}
