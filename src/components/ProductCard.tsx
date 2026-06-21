import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { formatPrice } from '../utils/format'
import { Star } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount =
    product.originalPrice &&
    Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  return (
    <article className="product-card">
      <Link to={`/product/${product.slug}`} className="product-card__link">
        <div className="product-card__image-wrap">
          <img src={product.images[0]} alt={product.name} loading="lazy" />
          {product.newArrival && <span className="product-card__badge product-card__badge--new">New</span>}
          {discount && (
            <span className="product-card__badge product-card__badge--sale">-{discount}%</span>
          )}
        </div>
        <div className="product-card__info">
          <p className="product-card__category">{product.category}</p>
          <h3 className="product-card__name">{product.name}</h3>
          <div className="product-card__rating">
            <Star size={12} fill="currentColor" />
            <span>{product.rating}</span>
            <span className="product-card__reviews">({product.reviewCount})</span>
          </div>
          <div className="product-card__price">
            <span className="product-card__price-current">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="product-card__price-original">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
      </Link>
    </article>
  )
}
