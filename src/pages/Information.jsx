import { useState } from 'react'
import { normalize } from '../lib/booking'
import InquiryPanel from '../components/InquiryPanel'
import { PhoneLink } from '../components/ContactChannels'
import { Button } from '../components/ui'

const faqs = [
  {
    question: 'How do I plan a trip with VietJourney?',
    answer:
      'Explore the travel ideas, open an experience and share your wishes through WhatsApp or Zalo. Our team will help you discuss dates, an itinerary and a personalised quote.',
  },
  {
    question: 'Can you tailor an itinerary for my group?',
    answer:
      'Tell us your destination, preferred dates, group size, children’s ages and interests. We can discuss the options directly with you.',
  },
  {
    question: 'Are the prices on the website final?',
    answer:
      'Prices are guides for planning. Your dates, group size and chosen services can affect the quote. Please contact our team to confirm the details.',
  },
  {
    question: 'Do I need an account?',
    answer:
      'No account is needed. Browse freely and contact us directly. Saved trip ideas stay in the browser where you saved them.',
  },
  {
    question: 'Can I pay or confirm a booking on the website?',
    answer:
      'This website introduces travel ideas and itineraries. Arrangements, availability, payment and cancellation details are discussed directly with our team.',
  },
  {
    question: 'How can I ask about changes or special requests?',
    answer:
      'Contact us on WhatsApp, Zalo or by phone with your trip details. Please confirm any changes and applicable conditions with our team before travelling.',
  },
]

export function Help() {
  const [query, setQuery] = useState('')
  const filtered = faqs.filter((faq) =>
    normalize(`${faq.question} ${faq.answer}`).includes(normalize(query)),
  )
  return (
    <main id="main">
      <section className="help-hero">
        <span className="eyebrow">A little help for your journey</span>
        <h1>How can we help?</h1>
        <label className="help-search">
          <input
            type="search"
            aria-label="Search help topics"
            placeholder="Search for an answer"
            value={query}
            maxLength={120}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </section>
      <div className="container utility-page">
        <div className="faq-layout">
          <section>
            <h2>Planning your trip</h2>
            <div className="faq-list">
              {filtered.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
              {!filtered.length && (
                <p>No answers found. Try another search or contact our team.</p>
              )}
            </div>
          </section>
          <aside className="content-panel help-sidebar">
            <h2>Talk to our team</h2>
            <p>
              Have a destination or an itinerary in mind? Let’s talk about it.
            </p>
            <PhoneLink />
            <Button href="/contact">Plan your trip</Button>
          </aside>
        </div>
      </div>
    </main>
  )
}

export function Contact() {
  return (
    <main id="main" className="container utility-page">
      <div className="contact-layout">
        <section className="contact-intro">
          <span className="eyebrow">Let’s design your next journey</span>
          <h1>Your Vietnam trip starts with a conversation.</h1>
          <p>
            Browse our travel ideas or tell us what you have in mind. We’ll help
            you explore an itinerary that suits your dates, pace and interests.
          </p>
          <PhoneLink />
          <div className="content-panel inquiry-how-it-works">
            <h2>A simple way to plan</h2>
            <ol>
              <li>Share your destination, dates and group size.</li>
              <li>Talk through the itinerary and services with our team.</li>
              <li>
                Confirm your personalised quote and arrangements directly.
              </li>
            </ol>
          </div>
        </section>
        <InquiryPanel />
      </div>
    </main>
  )
}

const documents = {
  about: {
    title: 'Thoughtful journeys through Vietnam.',
    intro:
      'VietJourney brings together travel ideas, stays, cruises, transfers and local experiences to help you imagine your next journey.',
    sections: [
      [
        'Start with an idea',
        'Explore destinations, photos and suggested itineraries. Save the experiences that interest you and share them with our team.',
      ],
      [
        'Make it your own',
        'Your dates, interests and travelling companions shape the trip. Talk to us directly on WhatsApp or Zalo to discuss your plans.',
      ],
      [
        'Plan through conversation',
        'We will discuss the itinerary, services and quote directly with you. You do not need an account or online checkout to get in touch.',
      ],
    ],
  },
  terms: {
    title: 'Travel planning information',
    intro:
      'This website presents travel ideas and reference information to help you plan a trip with our team.',
    sections: [
      [
        'Itineraries and guide prices',
        'Displayed itineraries and prices are indicative. Please contact our team to confirm the services, dates, inclusions and personalised quote before making arrangements.',
      ],
      [
        'Direct arrangements',
        'The website does not take payments or issue booking confirmations. Payment, changes and cancellation conditions are discussed directly for your chosen itinerary.',
      ],
      [
        'Questions about your trip',
        'Please use our contact channels to ask about your group, accessibility requirements, children or any other special requests.',
      ],
    ],
  },
  privacy: {
    title: 'Privacy information',
    intro: 'You can explore the website without creating an account.',
    sections: [
      [
        'Browser preferences',
        'Saved trip ideas and preferences are stored in your browser. Clearing browser storage removes saved information on that device.',
      ],
      [
        'Trip enquiries',
        'Details entered in the enquiry fields prepare a message on your device. They are not submitted to a website contact database. You choose whether to send that message in your messaging app.',
      ],
      [
        'External contact channels',
        'WhatsApp and Zalo open their own websites or apps. Information you send there is handled by the relevant messaging service and our conversation with you.',
      ],
    ],
  },
}

export function Information({ page }) {
  const document = documents[page] || documents.about
  return (
    <main id="main" className="container utility-page document-page">
      <h1>{document.title}</h1>
      <p className="lead">{document.intro}</p>
      {document.sections.map(([heading, text]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
      <Button href="/contact">Talk to our team</Button>
    </main>
  )
}
