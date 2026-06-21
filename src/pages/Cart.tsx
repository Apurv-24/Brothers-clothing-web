import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, CheckCircle } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { getProductById } from '../data/products'
import { formatPrice } from '../utils/format'

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart()
  const [checkedOut, setCheckedOut] = useState(false)

  const shipping = subtotal >= 150 ? 0 : 12
  const total = subtotal + shipping

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()
    setCheckedOut(true)
    clearCart()
  }

  if (checkedOut) {
    return (
      <main className="container page-center checkout-success">
        <CheckCircle size={64} />
        <h1>Order Placed!</h1>
        <p>Thank you for shopping with Lemme. You'll receive a confirmation email shortly.</p>
        <Link to="/shop" className="btn btn--primary">
          Continue Shopping
        </Link>
      </main>
    )
  }

  if (items.length === 0) {
    return (
      <main className="container page-center empty-cart">
        <ShoppingBag size={64} strokeWidth={1} />
        <h1>Your cart is empty</h1>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="btn btn--primary">
          Start Shopping
        </Link>
      </main>
    )
  }

  return (
    <main className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>
        <p className="cart-page__count">{items.length} item(s)</p>

        <div className="cart-page__grid">
          <div className="cart-items">
            {items.map((item) => {
              const product = getProductById(item.productId)
              if (!product) return null

              return (
                <div key={`${item.productId}-${item.size}-${item.color}`} className="cart-item">
                  <Link to={`/product/${product.slug}`} className="cart-item__image">
                    <img src={product.images[0]} alt={product.name} />
                  </Link>
                  <div className="cart-item__info">
                    <Link to={`/product/${product.slug}`}>
                      <h3>{product.name}</h3>
                    </Link>
                    <p className="cart-item__meta">
                      {item.color} / Size {item.size}
                    </p>
                    <p className="cart-item__price">{formatPrice(product.price)}</p>
                  </div>
                  <div className="cart-item__actions">
                    <div className="quantity-control">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.color, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.color, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      className="cart-item__remove"
                      onClick={() => removeItem(item.productId, item.size, item.color)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="cart-item__total">
                    {formatPrice(product.price * item.quantity)}
                  </p>
                </div>
              )
            })}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <div className="cart-summary__row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="cart-summary__row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            {subtotal < 150 && (
              <p className="cart-summary__note">
                Add {formatPrice(150 - subtotal)} more for free shipping
              </p>
            )}
            <div className="cart-summary__row cart-summary__total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <form className="checkout-form" onSubmit={handleCheckout}>
              <h3>Checkout</h3>
              <input type="text" placeholder="Full name" required />
              <input type="email" placeholder="Email address" required />
              <input type="text" placeholder="Shipping address" required />
              <input type="text" placeholder="City, State, ZIP" required />
              <input type="text" placeholder="Card number (demo)" required />
              <button type="submit" className="btn btn--primary btn--full">
                Place Order — {formatPrice(total)}
              </button>
              <p className="checkout-form__note">Demo checkout — no real payment processed.</p>
            </form>
          </aside>
        </div>
      </div>
    </main>
  )
}
