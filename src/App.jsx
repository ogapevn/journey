import { Component, useEffect } from 'react'
import { categories, productById } from './data/catalog'
import { TravelProvider } from './context/TravelContext'
import { useRoute } from './hooks/useRoute'
import { Footer, Header, Toast } from './components/Layout'
import { Button, EmptyState } from './components/ui'
import Home from './pages/Home'
import Listing from './pages/Listing'
import Detail from './pages/Detail'
import Wishlist from './pages/Wishlist'
import { ContactDock } from './components/ContactChannels'
import Explore from './pages/Explore'
import { Contact, Help, Information } from './pages/Information'

class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed)
      return (
        <main className="container utility-page">
          <EmptyState
            title="A little detour"
            description="Something interrupted this page. Your saved plans are still in this browser."
          />
          <div className="centered">
            <Button onClick={() => window.location.reload()}>
              Reload page
            </Button>
          </div>
        </main>
      )
    return this.props.children
  }
}

function Application() {
  const route = useRoute()
  const category = categories.find((item) => `/${item.id}` === route.path)
  const product = route.path.startsWith('/experiences/')
    ? productById(route.path.slice('/experiences/'.length))
    : undefined
  const home = route.path === '/'
  // Filter and sort changes update the URL without discarding an open mobile drawer.
  const pageParams = new URLSearchParams(route.params)
  pageParams.delete('filter')
  pageParams.delete('sort')
  const contentKey = `${route.path}?${pageParams}`
  const title = home
    ? 'Vietnam tour ideas & personalised travel planning'
    : product?.title ||
      category?.label ||
      {
        '/wishlist': 'Your wishlist',
        '/contact': 'Plan your trip',
        '/help': 'Help Center',
        '/destinations': 'Explore Vietnam',
      }[route.path] ||
      'Your Vietnam journey'

  useEffect(() => {
    document.title = `${title} | VietJourney`
  }, [title])
  useEffect(() => {
    const main = document.getElementById('main')
    if (main) {
      main.setAttribute('tabindex', '-1')
      main.focus({ preventScroll: true })
    }
  }, [contentKey])

  let page
  if (home) page = <Home />
  else if (category || route.path === '/search')
    page = <Listing category={category?.id} params={route.params} />
  else if (product) page = <Detail product={product} params={route.params} />
  else if (route.path === '/wishlist') page = <Wishlist />
  else if (
    route.path === '/destinations' ||
    route.path.startsWith('/destinations/')
  )
    page = <Explore slug={route.path.split('/')[2]} />
  else if (route.path === '/help') page = <Help />
  else if (
    [
      '/contact',
      '/become-supplier',
      '/cart',
      '/checkout',
      '/account',
      '/bookings',
    ].includes(route.path) ||
    route.path.startsWith('/booking/')
  )
    page = <Contact />
  else if (['/about', '/terms', '/privacy'].includes(route.path))
    page = <Information page={route.path.slice(1)} />
  else
    page = (
      <main id="main" className="container utility-page">
        <EmptyState
          icon="compass"
          title="You’ve wandered off the beaten path"
          description="This page doesn’t exist, but your next great experience is just around the corner."
          action="Back to exploring"
        />
      </main>
    )

  return (
    <>
      <Header
        home={home}
        active={category?.id || product?.category}
        detail={Boolean(product)}
      />
      <ErrorBoundary key={contentKey}>
        <div className="route-content">{page}</div>
      </ErrorBoundary>
      <Footer
        home={home}
        compact={Boolean(product)}
        listing={Boolean(category)}
      />
      <ContactDock />
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <TravelProvider>
      <Application />
    </TravelProvider>
  )
}
