import { Link } from 'react-router-dom'
import { ArrowRight, Truck, RefreshCw, Shield } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { getFeaturedProducts, getNewArrivals } from '../data/products'

export default function Home() {
  const featured = getFeaturedProducts()
  const newArrivals = getNewArrivals()

  return (
    <main>
      <section className="hero">
        <div className="hero__bg">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728f8000b?w=1600&q=80"
            alt="Fashion collection"
          />
          <div className="hero__overlay" />
        </div>
        <div className="hero__content container">
          <p className="hero__eyebrow">Spring / Summer 2026</p>
          <h1 className="hero__title">
            Wear what
            <br />
            <em>feels right</em>
          </h1>
          <p className="hero__subtitle">
            Thoughtfully designed pieces for the modern wardrobe. Premium quality, effortless style.
          </p>
          <div className="hero__actions">
            <Link to="/shop" className="btn btn--primary">
              Shop Collection
              <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn btn--ghost">
              Our Story
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container features__grid">
          <div className="feature">
            <Truck size={24} />
            <h3>Free Shipping</h3>
            <p>On orders over $150</p>
          </div>
          <div className="feature">
            <RefreshCw size={24} />
            <h3>Easy Returns</h3>
            <p>30-day return policy</p>
          </div>
          <div className="feature">
            <Shield size={24} />
            <h3>Quality Guarantee</h3>
            <p>Premium materials only</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__header">
            <div>
              <p className="section__eyebrow">Curated for you</p>
              <h2 className="section__title">Featured Collection</h2>
            </div>
            <Link to="/shop" className="section__link">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="banner">
        <div className="banner__image">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80"
            alt="New season styles"
          />
        </div>
        <div className="banner__content">
          <p className="section__eyebrow">Just dropped</p>
          <h2>New Arrivals</h2>
          <p>Fresh styles for the season ahead. Limited quantities available.</p>
          <Link to="/shop?filter=new" className="btn btn--primary">
            Shop New In
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__header">
            <div>
              <p className="section__eyebrow">Latest styles</p>
              <h2 className="section__title">New Arrivals</h2>
            </div>
          </div>
          <div className="product-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <h2>Join the Lemme community</h2>
          <p>Subscribe for exclusive drops, styling tips, and 10% off your first order.</p>
          <form className="cta__form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" required />
            <button type="submit" className="btn btn--primary">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
