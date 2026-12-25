const symbols = {
  search: 'search',
  heart: 'favorite_border',
  cart: 'shopping_cart',
  user: 'person',
  globe: 'language',
  calendar: 'calendar_today',
  users: 'group',
  pin: 'location_on',
  hotel: 'hotel',
  boat: 'directions_boat',
  car: 'directions_car',
  ticket: 'confirmation_number',
  star: 'star',
  arrow: 'arrow_forward',
  chevron: 'chevron_right',
  down: 'expand_more',
  close: 'close',
  check: 'check',
  circleCheck: 'check_circle',
  shield: 'verified_user',
  headset: 'support_agent',
  compass: 'explore',
  filter: 'tune',
  map: 'map',
  list: 'view_list',
  clock: 'schedule',
  share: 'share',
  photos: 'photo_library',
  wifi: 'wifi',
  food: 'restaurant',
  sun: 'beach_access',
  luggage: 'luggage',
  mail: 'mail',
  plus: 'add',
  minus: 'remove',
  trash: 'delete',
  lock: 'lock',
  info: 'info',
  bed: 'king_bed',
  event: 'event',
  airport: 'flight_land',
  shuttle: 'airport_shuttle',
  pool: 'pool',
  spa: 'spa',
  fitness: 'fitness_center',
  kayak: 'kayaking',
  family: 'family_restroom',
  route: 'route',
  sailing: 'sailing',
  activity: 'local_activity',
  area: 'square_foot',
  available: 'event_available',
  hiking: 'hiking',
  heritage: 'temple_buddhist',
}

export default function Icon({
  name,
  size = 20,
  className = '',
  filled = false,
  style,
  ...props
}) {
  return (
    <span
      className={`icon material-symbols-outlined ${className}`}
      aria-hidden="true"
      data-symbol={
        name === 'heart' && filled
          ? 'favorite'
          : symbols[name] || symbols.compass
      }
      style={{
        fontSize: size,
        width: size,
        height: size,
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}`,
        ...style,
      }}
      {...props}
    />
  )
}
