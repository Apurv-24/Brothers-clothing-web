import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import type { Category } from '../types'

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'men', label: 'Men' },
  { value: 'women', label: 'Women' },
  { value: 'accessories', label: 'Accessories' },
]

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating'

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()

  const category = (searchParams.get('category') as Category) || 'all'
  const search = searchParams.get('search') || ''
  const filterNew = searchParams.get('filter') === 'new'
  const sort = (searchParams.get('sort') as SortOption) || 'featured'

  const filtered = useMemo(() => {
    let result = [...products]

    if (category !== 'all') {
      result = result.filter((p) => p.category === category)
    }

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      )
    }

    if (filterNew) {
      result = result.filter((p) => p.newArrival)
    }

    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }, [category, search, filterNew, sort])

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value === 'all' || value === 'featured' || !value) {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next)
  }

  return (
    <main className="shop-page">
      <div className="shop-page__hero">
        <div className="container">
          <h1>{filterNew ? 'New Arrivals' : search ? `Results for "${search}"` : 'Shop All'}</h1>
          <p>{filtered.length} products</p>
        </div>
      </div>

      <div className="container shop-page__layout">
        <aside className="shop-filters">
          <h3>Categories</h3>
          <ul className="shop-filters__list">
            {categories.map((cat) => (
              <li key={cat.value}>
                <button
                  className={category === cat.value ? 'active' : ''}
                  onClick={() => updateParam('category', cat.value === 'all' ? '' : cat.value)}
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>

          <h3>Sort by</h3>
          <select
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value === 'featured' ? '' : e.target.value)}
            className="shop-filters__select"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </aside>

        <div className="shop-page__products">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>No products found.</p>
              <button onClick={() => setSearchParams({})} className="btn btn--outline">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
