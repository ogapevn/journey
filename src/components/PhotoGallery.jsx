import Icon from './Icon'

export default function PhotoGallery({
  images,
  title,
  onOpen,
  variant = 'hotels',
}) {
  const tile = (index) =>
    images[index] && (
      <button
        className={`gallery-tile gallery-tile-${index}`}
        key={images[index]}
        onClick={() => onOpen(index)}
        aria-label={`View photo ${index + 1} of ${title}`}
      >
        <img
          src={images[index]}
          alt={index === 0 ? title : `${title}, view ${index + 1}`}
          fetchPriority={index === 0 ? 'high' : 'auto'}
        />
      </button>
    )
  const splitMiddle = variant === 'hotels' || variant === 'cruises'
  return (
    <section
      className={`detail-gallery ${images.length === 1 ? 'gallery-single' : ''}`}
      aria-label={`${title} photos`}
    >
      {tile(0)}
      <div
        className={`gallery-column ${splitMiddle ? '' : 'gallery-column-single'}`}
      >
        {tile(1)}
        {splitMiddle && tile(2)}
      </div>
      <div className="gallery-column">
        {tile(splitMiddle ? 3 : 2)}
        {tile(splitMiddle ? 4 : 3)}
      </div>
      {variant !== 'attractions' && variant !== 'transportation' && (
        <button
          className="button button-outline gallery-more"
          onClick={() => onOpen(0)}
        >
          <Icon name="photos" size={18} />
          Show all {images.length} photos
        </button>
      )}
      <span className="mobile-photo-count">1 / {images.length} photos</span>
    </section>
  )
}
