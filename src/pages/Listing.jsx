import { useState } from 'react'
import {
  allProducts,
  categories,
  categoryById,
  filtersByCategory,
  initialFilters,
  filterLabels,
} from '../data/catalog'
import { filterProducts } from '../lib/booking'
import { featuredTours, interests } from '../data/home'
import Link from '../components/Link'
import { navigate } from '../hooks/useRoute'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'
import SearchForm from '../components/SearchForm'
import { Breadcrumbs, Button, EmptyState, Modal } from '../components/ui'

function Filters({ groups, selected, onToggle, onReset }) {
  return (
    <div className="filters">
      <div className="filters-heading">
        <h3>Filters</h3>
        <button className="text-link" onClick={onReset}>
          Reset
        </button>
      </div>
      {groups.map((group) => (
        <fieldset key={group.title}>
          <legend>{group.title}</legend>
          {group.options.map((option) => (
            <label className="filter-option" key={option}>
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => onToggle(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>
      ))}
    </div>
  )
}

function DestinationMap({ items }) {
  const [active, setActive] = useState(items[0]?.id)
  const locations = {
    Hanoi: [41, 17],
    'Ha Long': [63, 22],
    'Lan Ha': [65, 25],
    'Bai Tu': [67, 20],
    'Da Nang': [60, 48],
    'Hoi An': [64, 53],
    'Phu Quoc': [28, 88],
    'Sa Pa': [31, 9],
    Hue: [53, 44],
    Mekong: [39, 85],
    'Airport Transfer': [41, 17],
    'Private Car': [60, 48],
    'Intercity Bus': [31, 9],
    'Scenic Rail': [53, 44],
  }
  const selected = items.find((item) => item.id === active) || items[0]
  return (
    <div className="destination-map">
      <div
        className="map-canvas"
        aria-label="Approximate destinations in Vietnam"
      >
        <svg viewBox="0 0 450 600" aria-hidden="true" className="vietnam-map">
          <path
            d="M140 20 220 35 235 65 290 80 270 115 235 120 215 160 240 205 265 245 285 275 305 310 320 360 315 410 285 455 245 475 205 485 170 520 130 510 125 485 160 465 185 455 235 440 270 405 275 355 255 315 230 270 210 225 190 190 170 145 140 120 120 80Z"
            fill="#e4ecdc"
            stroke="#c1cfb5"
            strokeWidth="2"
          />
          <path
            d="M191 85Q160 140 215 220T290 375Q285 445 180 482"
            fill="none"
            stroke="#fff"
            strokeWidth="8"
          />
          <text
            x="150"
            y="310"
            fill="#809172"
            fontSize="17"
            transform="rotate(60 150 310)"
          >
            VIETNAM
          </text>
          <text x="320" y="240" fill="#7bafb7" fontSize="12">
            EAST SEA
          </text>
        </svg>
        {items.map((item, index) => {
          const position = Object.entries(locations).find(([key]) =>
            item.location.includes(key),
          )?.[1] || [46, 65]
          return (
            <button
              key={item.id}
              className={`map-pin ${selected?.id === item.id ? 'active' : ''}`}
              style={{
                left: `${position[0] + (index % 2) * 5}%`,
                top: `${position[1] + (index % 3) * 3}%`,
              }}
              onClick={() => setActive(item.id)}
              aria-label={item.title}
            >
              <Icon name="pin" size={17} />
              {index + 1}
            </button>
          )
        })}
        <span className="map-caption">
          Destination overview · approximate locations
        </span>
      </div>
      {selected && <ProductCard product={selected} />}
    </div>
  )
}

export default function Listing({ category, params }) {
  const config = categoryById(category)
  const toursOnly = !config && params.get('collection') === 'tours'
  const interest = toursOnly
    ? interests.find((item) => item.id === params.get('interest'))
    : undefined
  const query = params.get('q') || ''
  const groups = config ? filtersByCategory[category] : []
  const selected = params.has('filter')
    ? params
        .getAll('filter')
        .filter(
          (value) =>
            groups.some((group) => group.options.includes(value)) ||
            initialFilters[category]?.includes(value),
        )
    : []
  const sort = params.get('sort') === 'name-asc' ? 'name-asc' : 'recommended'
  const [drawer, setDrawer] = useState(false)
  const [view, setView] = useState('list')
  const [limit, setLimit] = useState(4)
  const [activeCategory, setActiveCategory] = useState('all')
  let source = config
    ? allProducts.filter((product) => product.category === category)
    : toursOnly
      ? featuredTours
      : allProducts
  if (interest)
    source = source.filter((product) => product.interests.includes(interest.id))
  if (category === 'hotels') {
    const order = [
      'hyatt-regency-danang-resort',
      'anantara-hoi-an-resort',
      'la-siesta-classic-ma-may',
      'jw-marriott-phu-quoc-emerald-bay',
      'intercontinental-danang-sun-peninsula-resort',
    ]
    source = [...source].sort(
      (a, b) => order.indexOf(a.id) - order.indexOf(b.id),
    )
  }
  if (activeCategory !== 'all')
    source = source.filter((product) => product.category === activeCategory)
  let filtered = filterProducts(source, query, selected, groups, sort)
  const duration = params.get('duration')
  if (duration === 'overnight')
    filtered = filtered.filter((product) => product.duration.includes('2 days'))
  if (duration === 'day')
    filtered = filtered.filter((product) => product.cruiseFormat === 'day')
  const title =
    config?.label ||
    (interest
      ? `${interest.label} tours`
      : toursOnly
        ? 'Tours'
        : query
          ? `Things to do in ${query}`
          : 'Discover Vietnam')
  const toggleFilter = (option) => {
    const next = selected.includes(option)
      ? selected.filter((item) => item !== option)
      : [...selected, option]
    setLimit(4)
    const nextParams = new URLSearchParams(params)
    nextParams.delete('filter')
    next.forEach((item) => nextParams.append('filter', item))
    if (!next.length) nextParams.set('filter', 'none')
    navigate(`${window.location.pathname}?${nextParams}`, {
      replace: true,
      preserveScroll: true,
    })
  }
  const reset = () => {
    setLimit(4)
    const next = new URLSearchParams(params)
    next.delete('filter')
    next.set('filter', 'none')
    navigate(`${window.location.pathname}?${next}`, {
      replace: true,
      preserveScroll: true,
    })
  }
  const sortControl = (
    <label className="sort-control">
      <span>Sort by:</span>
      <select
        aria-label="Sort results"
        value={sort}
        onChange={(event) => {
          const next = new URLSearchParams(params)
          next.set('sort', event.target.value)
          navigate(`${window.location.pathname}?${next}`, {
            replace: true,
            preserveScroll: true,
          })
        }}
      >
        <option value="recommended">Recommended</option>
        <option value="name-asc">Name: A to Z</option>
      </select>
    </label>
  )
  const filterPanel = (
    <Filters
      groups={groups}
      selected={selected}
      onToggle={toggleFilter}
      onReset={reset}
    />
  )

  return (
    <main id="main" className={`listing-page listing-${category || 'search'}`}>
      <section className="listing-search">
        <div className="container">
          <SearchForm
            category={category || 'hotels'}
            hero={!config}
            initial={Object.fromEntries(params)}
            collection={toursOnly ? 'tours' : undefined}
            compact
          />
        </div>
      </section>
      <div className="container listing-container">
        <Breadcrumbs
          items={[
            { label: 'Vietnam', href: '/destinations' },
            {
              label: config?.label || (toursOnly ? 'Tours' : 'Search results'),
            },
          ]}
        />
        <div className="listing-heading">
          <div>
            <h1>{title}</h1>
            <p>
              <strong>{filtered.length}</strong>{' '}
              {config
                ? `${config.noun} across Vietnam`
                : 'unforgettable experiences'}
              {query && ` · ${query}`}
            </p>
          </div>
          <div className="listing-tools">
            {category === 'hotels' && (
              <div className="view-toggle">
                <button
                  className={view === 'list' ? 'active' : ''}
                  onClick={() => setView('list')}
                >
                  <Icon name="list" size={16} />
                  List view
                </button>
                <button
                  className={view === 'map' ? 'active' : ''}
                  onClick={() => setView('map')}
                >
                  <Icon name="map" size={16} />
                  Map view
                </button>
              </div>
            )}
            {sortControl}
          </div>
        </div>
        {!config && !toursOnly && (
          <div className="search-category-pills">
            <button
              className={`button button-outline ${activeCategory === 'all' ? 'selected' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All experiences
            </button>
            {categories.map((category) => (
              <button
                className={`button button-outline ${activeCategory === category.id ? 'selected' : ''}`}
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
              >
                <Icon name={category.icon} size={18} />
                {category.label}
              </button>
            ))}
          </div>
        )}
        <div className="mobile-listing-tools">
          {config && (
            <Button variant="outline" onClick={() => setDrawer(true)}>
              <Icon name="filter" size={17} />
              Filters{selected.length > 0 && ` (${selected.length})`}
            </Button>
          )}
          {category === 'hotels' && (
            <Button
              variant="outline"
              onClick={() => setView(view === 'map' ? 'list' : 'map')}
            >
              <Icon name={view === 'map' ? 'list' : 'map'} size={17} />
              {view === 'map' ? 'List' : 'Map'}
            </Button>
          )}
          {sortControl}
        </div>
        {selected.length > 0 && (
          <div className="filter-chips">
            {selected.map((option) => (
              <button
                className="filter-chip"
                data-filter={option}
                onClick={() => toggleFilter(option)}
                key={option}
              >
                {filterLabels[option] || option}
                <Icon name="close" size={13} />
              </button>
            ))}
            <button className="clear-filters" onClick={reset}>
              Clear all
            </button>
          </div>
        )}
        <div className={`listing-layout ${!config ? 'no-sidebar' : ''}`}>
          {config && <aside className="filter-sidebar">{filterPanel}</aside>}
          <section
            aria-label="Search results"
            className="results"
            aria-live="polite"
          >
            {!filtered.length ? (
              <EmptyState
                icon="search"
                title="A new adventure is still out there"
                description="Try another destination or remove a few filters to find your perfect experience."
                action="Explore all experiences"
                href={config ? `/${category}` : '/search'}
              />
            ) : view === 'map' ? (
              <DestinationMap items={filtered} />
            ) : (
              <>
                <div
                  className={
                    !config
                      ? 'product-grid search-product-grid'
                      : 'results-list'
                  }
                >
                  {filtered.slice(0, limit).map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      list={Boolean(config)}
                      index={index}
                    />
                  ))}
                </div>
                <div className="load-more">
                  <p>
                    Showing {Math.min(limit, filtered.length)} of{' '}
                    {filtered.length} {config?.noun || 'experiences'}
                  </p>
                  {limit < filtered.length && (
                    <Button
                      variant="outline"
                      onClick={() => setLimit((value) => value + 4)}
                    >
                      Load more {config?.noun || 'experiences'}
                    </Button>
                  )}
                </div>
              </>
            )}
          </section>
        </div>
        <div className="listing-help">
          <Icon name="headset" />
          <span>
            A little help goes a long way.{' '}
            <Link href="/help">Let us help you plan.</Link>
          </span>
        </div>
      </div>
      {drawer && (
        <Modal
          title="Find your perfect experience"
          className="filter-modal"
          onClose={() => setDrawer(false)}
        >
          {filterPanel}
          <Button className="full-width" onClick={() => setDrawer(false)}>
            Show {filtered.length} results
          </Button>
        </Modal>
      )}
    </main>
  )
}
