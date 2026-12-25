function findSection(detail, title) {
  return detail.sections?.find((section) => section.title === title)
}

// Present the existing catalogue; never assign another activity's itinerary to it.
export function getActivityContent(product, detail, cruiseType = 'overnight') {
  const content = {
    intro: product.description,
    duration: product.duration || 'Plan around your dates',
    highlights: product.description
      .split('·')
      .map((text) => text.trim())
      .filter(Boolean),
    description: [detail.about || product.description],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    meeting: {
      name: product.location,
      description:
        'The exact meeting point and any pickup arrangements will be confirmed with your personalised itinerary.',
      query: `${product.location.split(' · ')[0]}, Vietnam`,
    },
    important: [
      'Share your preferred dates, group size and any special requirements with our team.',
      'Guide prices may vary with your dates and the services you choose. Please ask for a personalised quote.',
      'Confirm the final itinerary, meeting time, inclusions and any change or cancellation conditions directly with our team.',
    ],
  }
  if (!detail.hasReferenceDetail) return content

  if (product.category === 'cruises') {
    const dayCruise = cruiseType === 'day'
    const itinerary = findSection(detail, 'Itinerary')?.paragraphs || []
    const inclusions = findSection(detail, "What's included")?.items || []
    return {
      ...content,
      intro: dayCruise
        ? 'Explore the bay on a same-day cruise with a seafood buffet, kayaking and sunset tea.'
        : 'Discover Ha Long and Lan Ha Bay with a private balcony cabin, kayaking and time to unwind on the water.',
      duration: dayCruise ? '6 hours' : '2 days · 1 night',
      highlights: dayCruise
        ? [
            'A same-day journey on the bay',
            'Seafood buffet lunch on board',
            'Kayaking at Dark & Bright Cave',
            'Sunset tea before returning to shore',
          ]
        : (findSection(detail, 'Highlights & sailing route')?.items || []).map(
            (item) => item.replace(/^check_circle\s+/, ''),
          ),
      description: dayCruise ? [detail.options[2].description] : itinerary,
      itinerary: dayCruise
        ? [
            {
              title: 'Day cruise',
              description: detail.options[2].description,
              icon: 'boat',
            },
          ]
        : [
            {
              title: 'Starting location',
              description: 'Tuan Chau Marina, Ha Long Bay',
              icon: 'pin',
            },
            {
              title: 'Day 1 · Lan Ha Bay',
              description: itinerary[0] || '',
              icon: 'boat',
            },
            {
              title: 'Day 2 · Dark & Bright Cave',
              description: itinerary[1] || '',
              icon: 'kayak',
            },
            {
              title: 'Return to Tuan Chau',
              description: 'Disembark at approximately 11:30.',
              icon: 'pin',
            },
          ],
      inclusions: dayCruise
        ? [
            'Seafood buffet lunch',
            'Kayaking at Dark & Bright Cave',
            'Sunset tea',
          ]
        : inclusions
            .filter((item) => item.startsWith('check '))
            .map((item) => item.slice(6)),
      exclusions: dayCruise
        ? []
        : inclusions
            .filter((item) => item.startsWith('close '))
            .map((item) => item.slice(6)),
      meeting: {
        name: 'Tuan Chau Marina, Ha Long Bay',
        description:
          'Please contact our team to confirm your departure pier, check-in time and any transfer arrangements for the option you choose.',
        query: 'Tuan Chau Marina, Ha Long, Vietnam',
      },
    }
  }

  if (product.category === 'hotels')
    return {
      ...content,
      intro:
        'A secluded Son Tra Peninsula stay with ocean-view rooms, a private bay and time to enjoy Da Nang at your own pace.',
      highlights: [
        'A private 700-metre bay on Son Tra Peninsula',
        'Ocean-view rooms and terrace suites',
        'Infinity and lap pools, spa and wellness facilities',
        'Dining and room options to discuss with your advisor',
      ],
      description: [detail.about],
      inclusions: [
        'Daily breakfast for the room options shown',
        'Complimentary kayaks',
        'Wi-Fi and access to the fitness studio',
      ],
      meeting: {
        name: 'Bai Bac, Son Tra Peninsula, Da Nang',
        description:
          'Check-in is from 15:00 and check-out is until 12:00. Ask our team about arrival details and airport transfers.',
        query: 'InterContinental Danang Sun Peninsula Resort, Vietnam',
      },
    }

  if (product.category === 'transportation')
    return {
      ...content,
      duration: 'Approximately 45 minutes',
      intro:
        'Plan a comfortable journey from Da Nang Airport to Hoi An with vehicle options suited to your group.',
      description: (
        findSection(detail, 'Pickup & baggage details')?.paragraphs || []
      ).map((text) => text.replace('during checkout', 'with our team')),
      highlights: [
        'Private sedan, SUV and shared shuttle options',
        'Airport arrival meeting arrangements',
        'Door-to-door hotel drop-off for private transfers',
        'Discuss luggage and child-seat requirements before travelling',
      ],
      itinerary: [
        {
          title: 'Pickup at Da Nang Airport',
          description:
            'Meet your driver at the confirmed arrival meeting point.',
          icon: 'airport',
        },
        {
          title: 'Transfer to Hoi An',
          description:
            'Approximately 45 minutes by road. Your exact pickup and destination will be agreed with our team.',
          icon: 'car',
        },
        {
          title: 'Arrival',
          description: 'Your confirmed hotel or drop-off location in Hoi An.',
          icon: 'pin',
        },
      ],
      inclusions: [
        'Tolls, fuel and airport parking fees',
        'Up to 90 minutes waiting time for flight delays',
      ],
      meeting: {
        name: 'Da Nang International Airport',
        description:
          'Share your flight details and destination with our team so we can confirm the arrival terminal and meeting instructions.',
        query: 'Da Nang International Airport, Vietnam',
      },
    }

  if (product.category === 'attractions')
    return {
      ...content,
      intro:
        'Discover the Golden Bridge, French Village and mountain views at Sun World Ba Na Hills, above Da Nang.',
      duration: 'Explore at your own pace',
      description: findSection(detail, 'What to expect')?.paragraphs || [
        detail.about,
      ],
      highlights: [
        'Round-trip cable car access',
        'The Golden Bridge and mountain views',
        'French Village and Le Jardin D’Amour',
        'Choose an admission option with or without buffet lunch',
      ],
      inclusions: [
        'Round-trip cable car access',
        'Golden Bridge and French Village',
        'Fantasy Park rides included in the selected package',
      ],
      meeting: {
        name: 'Sun World Ba Na Hills, Da Nang',
        description:
          'Contact our team to confirm your travel date, entry instructions and any transport arrangements.',
        query: 'Sun World Ba Na Hills, Da Nang, Vietnam',
      },
    }
  return content
}
