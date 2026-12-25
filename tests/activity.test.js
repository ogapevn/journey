import test from 'node:test'
import assert from 'node:assert/strict'
import { getActivityContent } from '../src/data/activity.js'

test('an activity without its own itinerary does not inherit a supplier itinerary', () => {
  const product = {
    category: 'cruises',
    description: 'River views · Small group',
    location: 'Can Tho',
    duration: '1 day',
  }
  const content = getActivityContent(product, {
    hasReferenceDetail: false,
    about: 'A river trip.',
  })
  assert.deepEqual(content.itinerary, [])
  assert.deepEqual(content.highlights, ['River views', 'Small group'])
  assert.deepEqual(content.description, ['A river trip.'])
  assert.equal(content.meeting.query, 'Can Tho, Vietnam')
})

test('cruise information follows the selected format and separates included extras', () => {
  const product = {
    category: 'cruises',
    description: 'A cruise',
    location: 'Ha Long',
    duration: '2 days',
  }
  const detail = {
    hasReferenceDetail: true,
    options: [{}, {}, { description: '10:00 – 16:00 · Buffet and kayaking' }],
    sections: [
      {
        title: 'Highlights & sailing route',
        items: ['check_circle Private balcony'],
      },
      { title: 'Itinerary', paragraphs: ['First day', 'Second day'] },
      { title: "What's included", items: ['check Meals', 'close Drinks'] },
    ],
  }
  const overnight = getActivityContent(product, detail)
  assert.equal(overnight.duration, '2 days · 1 night')
  assert.deepEqual(overnight.inclusions, ['Meals'])
  assert.deepEqual(overnight.exclusions, ['Drinks'])
  const day = getActivityContent(product, detail, 'day')
  assert.equal(day.duration, '6 hours')
  assert.equal(day.itinerary.length, 1)
  assert.deepEqual(day.description, ['10:00 – 16:00 · Buffet and kayaking'])
  assert.doesNotMatch(day.description.join(' '), /First day|Second day/)
})
