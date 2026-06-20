// Navbar — top navigation bar
// Receives search state, cart count, and handlers as props

function Navbar({ search, onSearch, cartCount, onCartOpen }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-dot" />
        ShopReact
      </div>

      <div className="nav-right">
        {/* Search box */}
        <div className="search-wrap">
          <svg
            className="search-icon"
            width="14" height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            className="search-input"
            placeholder="Search products…"
            value={search}
            onChange={e => onSearch(e.target.value)}
          />
        </div>

        {/* Cart button */}
        <button className="cart-btn" onClick={onCartOpen}>
          🛒
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
          Cart
        </button>
      </div>
    </nav>
  )
}

export default Navbar
