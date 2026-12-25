import { useTravel } from '../context/useTravel'
import { allProducts } from '../data/catalog'
import ProductCard from '../components/ProductCard'
import { EmptyState } from '../components/ui'

export default function Wishlist() {
  const { wishlist } = useTravel()
  const items = allProducts.filter((product) => wishlist.includes(product.id))
  return (
    <main id="main" className="container utility-page">
      <h1>Your saved trip ideas</h1>
      <p className="muted">
        Keep your favourites here and share them with us when you’re ready to
        plan.
      </p>
      {items.length ? (
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="heart"
          title="Your next journey starts with an idea"
          description="Tap the heart on an experience to save it here."
          action="Explore experiences"
          href="/search"
        />
      )}
    </main>
  )
}
