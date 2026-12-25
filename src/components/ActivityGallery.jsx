import Icon from './Icon'

export default function ActivityGallery({ images, title, onOpen }) {
  return (
    <section
      className={`activity-gallery ${images.length === 1 ? 'activity-gallery-single' : ''}`}
      aria-label={`${title} photos`}
    >
      {images.slice(0, 3).map((src, index) => (
        <button
          key={src}
          type="button"
          className={`activity-gallery-tile gallery-tile-${index}`}
          aria-label={`View photo ${index + 1} of ${title}`}
          onClick={() => onOpen(index)}
        >
          <img
            src={src}
            alt={index === 0 ? title : `${title}, view ${index + 1}`}
            fetchPriority={index === 0 ? 'high' : 'auto'}
          />
        </button>
      ))}
      <button
        className="activity-photo-count"
        type="button"
        aria-label={`Show all ${images.length} photos`}
        onClick={() => onOpen(0)}
      >
        <Icon name="photos" size={18} />
        {images.length} photos
      </button>
    </section>
  )
}
