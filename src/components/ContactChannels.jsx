import {
  buildInquiryMessage,
  contactDetails,
  getWhatsAppUrl,
} from '../data/contact'

export function ContactIcon({ channel, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {channel === 'phone' ? (
        <path
          d="m7 3-3 1c-2 5 7 14 12 16l4-3-4-4-3 2c-2-1-4-3-5-5l2-3-3-4Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      ) : (
        <>
          <path
            d="M20.5 11.5a8.5 8.5 0 0 1-12.2 7.6L3 21l1.9-5.3A8.5 8.5 0 1 1 20.5 11.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {channel === 'whatsapp' && (
            <path
              d="m8 7-1 2c.8 3.4 2.6 5.2 6 6l2-1-2-2-1 1c-1.5-.6-2.4-1.5-3-3l1-1-2-2Z"
              fill="currentColor"
            />
          )}
          {channel === 'messenger' && (
            <path
              d="m6.5 14 4.5-5 2.5 2 4-3-4.5 6-2.5-2-4 2Z"
              fill="currentColor"
            />
          )}
          {channel === 'zalo' && (
            <path
              d="M8 8h7l-7 7h7"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </>
      )}
    </svg>
  )
}

export default function ContactChannels({
  message = buildInquiryMessage(),
  compact = false,
  onNavigate,
  whatsappLabel = 'WhatsApp',
}) {
  const channels = [
    { id: 'whatsapp', name: 'WhatsApp', href: getWhatsAppUrl(message) },
    { id: 'zalo', name: 'Zalo', href: contactDetails.zaloUrl },
    { id: 'messenger', name: 'Messenger', href: contactDetails.messengerUrl },
  ]
  return (
    <div
      className={`contact-channels ${compact ? 'contact-channels-compact' : ''}`}
      role="group"
      aria-label="Contact channels"
    >
      {channels.map(({ id, name, href }) =>
        href ? (
          <a
            key={id}
            className={`contact-channel channel-${id}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            onClick={onNavigate}
          >
            <ContactIcon channel={id} />
            <span>{id === 'whatsapp' ? whatsappLabel : name}</span>
          </a>
        ) : (
          <button
            key={id}
            type="button"
            className={`contact-channel channel-${id}`}
            aria-label={name}
            title={name}
            disabled
          >
            <ContactIcon channel={id} />
            <span>{id === 'whatsapp' ? whatsappLabel : name}</span>
          </button>
        ),
      )}
    </div>
  )
}

export function ContactDock() {
  return (
    <aside className="contact-dock" aria-label="Quick contact">
      <ContactChannels compact />
    </aside>
  )
}

export function PhoneLink({ children, className = '' }) {
  return (
    <a
      className={`phone-link ${className}`}
      href={`tel:${contactDetails.phoneInternational}`}
      aria-label={`Call ${contactDetails.phoneDisplay}`}
    >
      <ContactIcon channel="phone" size={18} />
      {children || contactDetails.phoneDisplay}
    </a>
  )
}
