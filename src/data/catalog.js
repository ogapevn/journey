import source from './catalog.json'
import presentation from './presentation.json'

const referenceListings = {
  hotels: 'sell_hotels',
  cruises: 'cruise',
  transportation: 'transportations',
  attractions: 'tickets_of_sightseeing',
}
export function getCardPresentation(
  product,
  { list = false, mobile = false } = {},
) {
  if (!source.products.some((item) => item.id === product.id)) return undefined
  const screen = list
    ? `${referenceListings[product.category]}_search_results`
    : 'vietjourney_homepage'
  const key = product.image.split('/').pop().split('.')[0]
  return presentation[`${screen}_${mobile ? 'mobile' : 'desktop'}`]?.[key]
}

export const categories = [
  {
    id: 'hotels',
    label: 'Stays',
    icon: 'hotel',
    action: 'View details',
    search: 'Search hotels',
    noun: 'stays',
  },
  {
    id: 'cruises',
    label: 'Cruises',
    icon: 'boat',
    action: 'View details',
    search: 'Search cruises',
    noun: 'cruises',
  },
  {
    id: 'transportation',
    label: 'Transfers',
    icon: 'car',
    action: 'View details',
    search: 'Search rides',
    noun: 'rides',
  },
  {
    id: 'attractions',
    label: 'Attractions',
    icon: 'ticket',
    action: 'View details',
    search: 'Search tickets',
    noun: 'experiences',
  },
]

export const hero = source.hero
export const products = source.products
export const extraProducts = [
  {
    ...products[1],
    id: 'intercontinental-danang-sun-peninsula-resort',
    title: source.details.hotels.title,
    price: 6450000,
    reviews: 1240,
    rating: 4.9,
    description: 'Private bay · Daily breakfast · Airport transfer',
  },
  {
    ...products[4],
    id: 'orchid-classic-cruise',
    title: source.details.cruises.title,
    reviews: 860,
  },
  {
    ...products[4],
    id: 'lan-ha-bay-day-cruise',
    title: 'Lan Ha Bay: Day Cruise with Lunch & Kayaking',
    price: 1650000,
    duration: '6 hours',
    description: '6 hours · Seafood buffet · Kayaking · Sunset tea',
    cruiseFormat: 'day',
  },
  {
    ...products[9],
    id: 'da-nang-hoi-an-round-trip-transfer',
    title: 'Da Nang Airport ↔ Hoi An round-trip transfer',
    price: 700000,
    description: 'Round-trip · Private service · Flexible pickup',
  },
  {
    ...products[12],
    id: 'ba-na-hills-ticket-buffet-combo',
    title: 'Ba Na Hills: Golden Bridge & Buffet Lunch Combo',
    price: 1250000,
    description: 'Cable car · Golden Bridge · International buffet',
  },
]
export const allProducts = [...products, ...extraProducts]
export const categoryById = (id) =>
  categories.find((category) => category.id === id)
export const productById = (id) =>
  allProducts.find((product) => product.id === id)
export const initialFilters = {
  hotels: ['5-star luxury', 'Free breakfast', 'Under 7,000,000 ₫ / night'],
  cruises: ['2 days · 1 night', 'Private balcony'],
  transportation: ['Private & Shared'],
  attractions: ['Instant QR ticket'],
}
export const filterLabels = { '5-star luxury': '5-star' }
export const productUrl = (product) => `/experiences/${product.id}`

export const destinations = [
  {
    name: 'Hanoi',
    description: 'Old Quarter stories & timeless charm',
    image: products[0].image,
  },
  {
    name: 'Ha Long Bay',
    description: 'A little wonder, a thousand islands',
    image: products[4].image,
  },
  {
    name: 'Da Nang',
    description: 'Golden bridges & endless coastlines',
    image: products[12].image,
  },
  {
    name: 'Hoi An',
    description: 'Lantern-lit evenings by the river',
    image: products[2].image,
  },
  {
    name: 'Phu Quoc',
    description: 'Your own slice of island paradise',
    image: products[3].image,
  },
  {
    name: 'Sa Pa',
    description: 'Above the clouds, beyond the ordinary',
    image: products[14].image,
  },
]

export const filtersByCategory = {
  hotels: [
    {
      title: 'Nightly budget (VND)',
      options: [
        'Under 2,500,000 ₫',
        '2,500,000 – 5,000,000 ₫',
        '5,000,000 – 7,000,000 ₫',
      ],
    },
    {
      title: 'Star classification',
      options: ['5-star luxury', '4-star upscale', '3-star comfort'],
    },
    {
      title: 'Property type',
      options: ['Beachfront resort', 'Boutique hotel', 'Private pool villa'],
    },
    {
      title: 'Amenities',
      options: ['Free breakfast', 'Infinity pool', 'Private beach'],
    },
  ],
  cruises: [
    {
      title: 'Cruise destination',
      options: ['Ha Long Bay', 'Lan Ha Bay', 'Bai Tu Long Bay', 'Mekong Delta'],
    },
    {
      title: 'Duration',
      options: ['Day cruise', '2 days · 1 night', '3 days · 2 nights'],
    },
    {
      title: 'Onboard experience',
      options: ['Kayaking included', 'Private balcony', 'All meals included'],
    },
  ],
  transportation: [
    {
      title: 'Vehicle type',
      options: ['Private car', 'Airport transfer', 'Sleeper bus', 'Train'],
    },
    { title: 'Service type', options: ['Private service', 'Shared service'] },
  ],
  attractions: [
    { title: 'Destination', options: ['Da Nang', 'Phu Quoc', 'Sa Pa', 'Hue'] },
    {
      title: 'Attraction type',
      options: ['Cable car', 'Theme park', 'Heritage site'],
    },
    {
      title: 'Price per person',
      options: [
        'Under 500,000 ₫',
        '500,000 – 900,000 ₫',
        '900,000 ₫ and above',
      ],
    },
  ],
}

export function getDetail(product) {
  const template = source.details[product.category]
  const canonical =
    extraProducts.slice(0, 2).some((item) => item.id === product.id) ||
    ['sun-world-ba-na-hills', 'da-nang-airport-hoi-an'].includes(product.id)
  const factor = canonical
    ? 1
    : product.price /
      template.options[product.cruiseFormat === 'day' ? 2 : 0].price
  const options = template.options.map((option, index) => ({
    ...option,
    id: `${product.id}-${index}`,
    price: Math.round((option.price * factor) / 1000) * 1000,
    originalPrice:
      product.category === 'hotels' && index === 0
        ? Math.round((7200000 * factor) / 1000) * 1000
        : undefined,
    capacity:
      product.category === 'transportation'
        ? [3, 5, 16][index]
        : product.category === 'hotels'
          ? [2, 3][index]
          : 20,
    unit:
      product.category === 'attractions'
        ? 'per adult'
        : product.category === 'transportation' && index === 2
          ? 'per person'
          : product.unit,
  }))
  if (product.category === 'hotels') {
    options[0].description =
      'Max 2 adults · 1 child　 · 1 King bed or 2 Twin beds　 · 70 m² · Ocean terrace'
    options[1].description =
      'Max 3 adults　 · 1 King bed + sofa bed　 · 90 m² · Club benefits'
  }
  const galleries = canonical
    ? template.images
    : [
        product.image,
        ...template.images.filter((image) => image !== product.image),
      ]
  if (!canonical) {
    return {
      title: product.title,
      about: product.description,
      images: [product.image],
      hasReferenceDetail: false,
      options: [
        {
          id: `${product.id}-info`,
          name: product.title,
          price: product.price,
          unit: product.unit,
        },
      ],
    }
  }
  return {
    ...template,
    hasReferenceDetail: true,
    options,
    images: galleries,
    title: canonical ? template.title : product.title,
    about: canonical
      ? template.sections[0]?.paragraphs[0]
      : `${product.title} brings you closer to ${product.location.split(' · ')[0]}. ${product.description}. Enjoy a thoughtfully selected experience with clear pricing, helpful local information, and flexible options for your journey through Vietnam.`,
  }
}
