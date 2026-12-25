// Update this file when the contact number or Messenger page changes.
export const contactDetails = Object.freeze({
  phoneDisplay: '0785 258 949',
  phoneInternational: '+84785258949',
  whatsappNumber: '84785258949',
  zaloUrl: 'https://zalo.me/0785258949',
  messengerUrl: '',
})

export function buildInquiryMessage({
  title = '',
  url = '',
  option = '',
  date = '',
  travelers = '',
  notes = '',
} = {}) {
  return [
    'Hello VietJourney, I would like help planning a trip.',
    title.trim() && `Experience: ${title.trim()}`,
    option.trim() && `Option: ${option.trim()}`,
    date && `Preferred date: ${date}`,
    travelers && `Travelers: ${travelers}`,
    notes.trim() && `My request: ${notes.trim()}`,
    url && `Link: ${url}`,
  ]
    .filter(Boolean)
    .join('\n')
}

export function getWhatsAppUrl(message = buildInquiryMessage()) {
  const url = new URL(`https://wa.me/${contactDetails.whatsappNumber}`)
  url.searchParams.set('text', message)
  return url.href
}
