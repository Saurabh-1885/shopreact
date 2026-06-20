// CartDrawer — slide-in cart panel
// Receives cart array and handler functions as props

function CartDrawer({ cart, onClose, onQty, onRemove }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const shipping  = subtotal >= 2000 ? 0 : 99
  const total     = subtotal + shipping

  // Close when user clicks the dark backdrop
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="backdrop" onClick={handleBackdropClick}>
      <div className="drawer">
        {/* Header */}
        <div className="drawer-header">
          <h2>
            Cart{' '}
            {cart.length > 0 && (
              <span style={{ fontWeight: 400, color: '#9ca3af' }}>
                ({cart.reduce((s, i) => s + i.qty, 0)} items)
              </span>
            )}
          </h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Items list */}
        <div className="drawer-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div>🛒</div>
              Your cart is empty
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-emoji">{item.emoji}</div>

                <div className="item-info">
                  <div className="item-name">{item.name}</div>
                  <div className="item-price">₹{item.price.toLocaleString()} each</div>
                </div>

                {/* Quantity controls — calls onQty with +1 or -1 */}
                <div className="qty-ctrl">
                  <button className="qty-btn" onClick={() => onQty(item.id, -1)}>−</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => onQty(item.id,  1)}>+</button>
                </div>

                <button className="remove-btn" onClick={() => onRemove(item.id)}>✕</button>
              </div>
            ))
          )}
        </div>

        {/* Footer: order summary */}
        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : '₹' + shipping}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            <button className="checkout-btn">Proceed to checkout →</button>
            {subtotal < 2000 && (
              <p className="free-shipping-note">
                Add ₹{(2000 - subtotal).toLocaleString()} more for free shipping
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default CartDrawer
