import { useSyncExternalStore } from 'react'

const subscribe = (notify) => {
  window.addEventListener('popstate', notify)
  return () => window.removeEventListener('popstate', notify)
}
const getLocation = () => window.location.pathname + window.location.search

export function navigate(
  path,
  { replace = false, preserveScroll = false } = {},
) {
  if (!path.startsWith('/') || path.startsWith('//')) return
  window.history[replace ? 'replaceState' : 'pushState']({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  if (!preserveScroll) window.scrollTo({ top: 0, behavior: 'instant' })
}

export function useRoute() {
  const location = useSyncExternalStore(subscribe, getLocation)
  const url = new URL(location, window.location.origin)
  return {
    path: url.pathname.replace(/\/$/, '') || '/',
    params: url.searchParams,
    location,
  }
}
