import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buildInquiryMessage,
  contactDetails,
  getWhatsAppUrl,
} from '../src/data/contact.js'

test('contact links use the supplied Vietnamese number and no invented Messenger account', () => {
  assert.equal(contactDetails.phoneDisplay, '0785 258 949')
  assert.equal(new URL(getWhatsAppUrl()).pathname, '/84785258949')
  assert.equal(contactDetails.zaloUrl, 'https://zalo.me/0785258949')
  assert.equal(contactDetails.messengerUrl, '')
})

test('WhatsApp drafts preserve the selected experience, dates and special characters', () => {
  const message = buildInquiryMessage({
    title: 'Hạ Long & Hội An',
    option: 'Private & family',
    date: '2027-01-20',
    travelers: '4',
    notes: 'Children: 2\nNo seafood & no peanuts',
    url: 'https://example.test/experiences/cruise?a=1&b=2',
  })
  const url = new URL(getWhatsAppUrl(message))
  assert.equal(url.origin, 'https://wa.me')
  assert.equal(url.searchParams.get('text'), message)
  assert.equal([...url.searchParams].length, 1)
  assert.match(message, /Experience: Hạ Long & Hội An/)
  assert.match(message, /Option: Private & family/)
  assert.match(message, /Preferred date: 2027-01-20/)
  assert.match(message, /Travelers: 4/)
})

test('a general enquiry omits empty optional fields', () => {
  const message = buildInquiryMessage()
  assert.equal(message, 'Hello VietJourney, I would like help planning a trip.')
  assert.doesNotMatch(
    message,
    /undefined|null|Experience:|Option:|Preferred date:/,
  )
})
