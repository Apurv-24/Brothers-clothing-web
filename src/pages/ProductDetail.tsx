import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, Star, Minus, Plus, Check, Truck, RefreshCw } from 'lucide-react'
import { getProductBySlug } from '../data/products'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined
  const { addItem } = useCart()

  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [error, setError] = useState('')

  if (!product) {
    return (
      <main className="container page-center">
        <h1>Product not found</h1>
        <Link to="/shop" className="btn btn--primary">
          Back to Shop
        </Link>
      </main>
    )
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError('Please select a size')
      return
    }
    if (!selectedColor && product.colors.length > 0) {
      setError('Please select a color')
      return
    }

    addItem({
      productId: product.id,
      size: selectedSize,
      color: selectedColor || product.colors[0]?.name || 'Default',
      quantity,
    })

    setAdded(true)
    setError('')
    setTimeout(() => setAdded(false), 2500)
  }

  return (
    <main className="product-detail">
      <div className="container">
        <Link to="/shop" className="product-detail__back">
          <ChevronLeft size={18} /> Back to shop
        </Link>

        <div className="product-detail__grid">
          <div className="product-detail__gallery">
            <div className="product-detail__main-image">
              <img src={product.images[selectedImage]} alt={product.name} />
            </div>
            {product.images.length > 1 && (
              <div className="product-detail__thumbs">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    className={selectedImage === i ? 'active' : ''}
                    onClick={() => setSelectedImage(i)}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product-detail__info">
            <p className="product-detail__category">{product.category}</p>
            <h1>{product.name}</h1>

            <div className="product-detail__rating">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                />
              ))}
              <span>{product.rating}</span>
              <span className="product-detail__reviews">({product.reviewCount} reviews)</span>
            </div>

            <div className="product-detail__price">
              <span className="product-detail__price-current">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="product-detail__price-original">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="product-detail__discount">
                    Save {formatPrice(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>

            <p className="product-detail__description">{product.description}</p>

            {product.colors.length > 0 && (
              <div className="product-detail__option">
                <label>Color: {selectedColor || 'Select'}</label>
                <div className="product-detail__colors">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      className={`color-swatch ${selectedColor === color.name ? 'active' : ''}`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                      onClick={() => {
                        setSelectedColor(color.name)
                        setError('')
                      }}
                      aria-label={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="product-detail__option">
              <label>Size</label>
              <div className="product-detail__sizes">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedSize(size)
                      setError('')
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="product-detail__option">
              <label>Quantity</label>
              <div className="quantity-control">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease">
                  <Minus size={16} />
                </button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} aria-label="Increase">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {error && <p className="product-detail__error">{error}</p>}

            <button
              className={`btn btn--primary btn--full ${added ? 'btn--success' : ''}`}
              onClick={handleAddToCart}
            >
              {added ? (
                <>
                  <Check size={18} /> Added to Cart
                </>
              ) : (
                'Add to Cart'
              )}
            </button>

            <div className="product-detail__perks">
              <div><Truck size={16} /> Free shipping over $150</div>
              <div><RefreshCw size={16} /> 30-day easy returns</div>
            </div>

            <div className="product-detail__details">
              <h3>Product Details</h3>
              <ul>
                {product.details.map((detail, i) => (
                  <li key={i}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
