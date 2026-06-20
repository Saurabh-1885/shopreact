// App — root component
// Owns all shared state and passes data + handlers down as props

import { useState, useEffect, useCallback } from 'react'
import PRODUCTS from './data/products'
import Navbar      from './components/Navbar'
import ProductCard from './components/ProductCard'
import CartDrawer  from './components/CartDrawer'

// Derive category list from product data (no duplicates)
const CATEGORIES = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))]

function App() {
  // ── State ──────────────────────────────────────────
  const [cart,     setCart]     = useState([])       // array of { ...product, qty }
  const [wishlist, setWishlist] = useState([])       // array of product ids
  const [search,   setSearch]   = useState('')       // search bar text
  const [category, setCategory] = useState('All')   // active category filter
  const [sort,     setSort]     = useState('default')// sort order
  const [cartOpen, setCartOpen] = useState(false)   // cart drawer visibility
  const [toast,    setToast]    = useState(null)     // toast message string | null

  // ── useEffect: update browser tab title with cart count ──
  useEffect(() => {
    const count = cart.reduce((s, i) => s + i.qty, 0)
    document.title = count > 0 ? `(${count}) ShopReact` : 'ShopReact'
  }, [cart])

  // ── Handlers ───────────────────────────────────────

  // Show a temporary toast notification
  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2000)
  }, [])

  // Add product to cart (or increment qty if already there)
  const addToCart = useCallback((product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { ...product, qty: 1 }]
    })
    showToast(`${product.name} added to cart`)
  }, [showToast])

  // Change qty by delta (+1 or -1); remove item if qty reaches 0
  const updateQty = useCallback((id, delta) => {
    setCart(prev =>
      prev
        .map(i => i.id === id ? { ...i, qty: i.qty + delta } : i)
        .filter(i => i.qty > 0)
    )
  }, [])

  // Remove item from cart entirely
  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id))
  }, [])

  // Toggle wishlist for a product id
  const toggleWishlist = useCallback((id) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }, [])

  // ── Derived data: filter + sort ────────────────────
  const visibleProducts = PRODUCTS
    .filter(p => category === 'All' || p.category === category)
    .filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.desc.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'rating')     return b.rating - a.rating
      return 0
    })

  const totalCartItems = cart.reduce((s, i) => s + i.qty, 0)

  // ── Render ─────────────────────────────────────────
  return (
    <>
      {/* Navbar receives search state + cart count as props */}
      <Navbar
        search={search}
        onSearch={setSearch}
        cartCount={totalCartItems}
        onCartOpen={() => setCartOpen(true)}
      />

      <main className="page">
        {/* ── Toolbar: category filters + sort ── */}
        <div className="toolbar">
          <div className="filter-pills">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={'filter-btn' + (category === cat ? ' active' : '')}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="sort-wrap">
            <span className="count-text">
              {visibleProducts.length} product{visibleProducts.length !== 1 ? 's' : ''}
            </span>
            <select
              className="sort-select"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Best Rated</option>
            </select>
          </div>
        </div>

        {/* ── Product grid or empty state ── */}
        {visibleProducts.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🔍</div>
            <p>No products match "<strong>{search}</strong>"</p>
          </div>
        ) : (
          <div className="grid">
            {visibleProducts.map(product => (
              // Each card gets the product data + its own cart qty + handlers
              <ProductCard
                key={product.id}
                product={product}
                cartQty={cart.find(i => i.id === product.id)?.qty ?? 0}
                wishlisted={wishlist.includes(product.id)}
                onAdd={addToCart}
                onWishlist={toggleWishlist}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── Cart drawer (conditionally rendered) ── */}
      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onQty={updateQty}
          onRemove={removeFromCart}
        />
      )}

      {/* ── Toast notification ── */}
      {toast && <div className="toast">{toast}</div>}
    </>
  )
}

export default App
