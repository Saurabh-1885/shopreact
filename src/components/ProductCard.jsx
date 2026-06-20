// ProductCard — displays a single product
// All data and event handlers come in as props from App

import Stars from './Stars'

function ProductCard({ product, cartQty, wishlisted, onAdd, onWishlist }) {
  return (
    <div className="card">
      {/* Product image (emoji placeholder) */}
      <div className="card-img">{product.emoji}</div>

      <div className="card-body">
        {/* Top row: category label + badges + wishlist */}
        <div className="card-top-row">
          <span className="card-category">{product.category}</span>
          <div className="badge-row">
            {product.badge === 'new'  && <span className="badge-new">New</span>}
            {product.badge === 'sale' && <span className="badge-sale">Sale</span>}
            <button
              className={'wishlist-btn' + (wishlisted ? ' liked' : '')}
              onClick={() => onWishlist(product.id)}
              title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              {wishlisted ? '♥' : '♡'}
            </button>
          </div>
        </div>

        <div className="card-name">{product.name}</div>
        <div className="card-desc">{product.desc}</div>

        {/* Stars receives rating as a prop */}
        <Stars rating={product.rating} />

        {/* Footer: price + add-to-cart button */}
        <div className="card-footer">
          <span className="price">₹{product.price.toLocaleString()}</span>
          <button
            className={'add-btn' + (cartQty > 0 ? ' in-cart' : '')}
            onClick={() => onAdd(product)}
          >
            {cartQty > 0 ? `In cart (${cartQty})` : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
