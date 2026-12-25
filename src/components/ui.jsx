import { useEffect, useId, useRef } from 'react'
import Link from './Link'
import Icon from './Icon'

export function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  ...props
}) {
  const classes = `button button-${variant} ${className}`
  return href ? (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  ) : (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export function Modal({ title, children, onClose, className = '', onKeyDown }) {
  const ref = useRef(null)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current
    const previousFocus = document.activeElement
    dialog.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])
  return (
    <dialog
      ref={ref}
      onKeyDown={onKeyDown}
      aria-labelledby={titleId}
      className={`modal ${className}`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === ref.current) {
          const bounds = ref.current.getBoundingClientRect()
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            onClose()
        }
      }}
    >
      <div className="modal-heading">
        <h2 id={titleId}>{title}</h2>
        <button
          className="icon-button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  )
}

export function EmptyState({
  icon = 'compass',
  title,
  description,
  action = 'Explore Vietnam',
  href = '/',
}) {
  return (
    <section className="empty-state">
      <span className="empty-icon">
        <Icon name={icon} size={40} />
      </span>
      <h2>{title}</h2>
      <p>{description}</p>
      <Button href={href}>
        {action}
        <Icon name="arrow" size={18} />
      </Button>
    </section>
  )
}

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <Link href="/">Home</Link>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`}>
          <Icon name="chevron" size={14} />
          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span
              aria-current={index === items.length - 1 ? 'page' : undefined}
            >
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}

export function Counter({
  label,
  value,
  onChange,
  min = 1,
  max = 20,
  description,
}) {
  return (
    <div className="counter-row">
      <div>
        <strong>{label}</strong>
        {description && <small>{description}</small>}
      </div>
      <div className="counter-controls">
        <button
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
        >
          <Icon name="minus" size={16} />
        </button>
        <output aria-label={label}>{value}</output>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        >
          <Icon name="plus" size={16} />
        </button>
      </div>
    </div>
  )
}

export function Rating({ product, verbose = false }) {
  return product.rating ? (
    <div className="rating">
      <Icon name="star" size={16} filled />
      <strong>{product.rating.toFixed(1)}</strong>
      <span>
        ({product.reviews.toLocaleString('en-US')}
        {verbose && <span className="desktop-copy"> reviews</span>})
      </span>
    </div>
  ) : null
}

export function ErrorMessage({ children }) {
  return children ? (
    <p className="form-error" role="alert">
      <Icon name="info" size={17} />
      {children}
    </p>
  ) : null
}
