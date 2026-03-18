import { useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { products, categories } from '../data/products'
import { useSearchStore } from '../store/searchStore'
import ProductGrid from '../components/product/ProductGrid'
import clsx from 'clsx'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
]

export default function ProductsPage() {
  const [searchParams] = useSearchParams()
  const { query, selectedCategory, sortBy, setQuery, setCategory, setSortBy } = useSearchStore()

  // Sync URL params on mount
  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setCategory(cat)
    const q = searchParams.get('q')
    if (q) setQuery(q)
  }, [])

  const filtered = useMemo(() => {
    let result = [...products]

    if (query.trim()) {
      const q = query.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q)) ||
        p.category.includes(q)
      )
    }

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory)
    }

    switch (sortBy) {
      case 'price-asc':  result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'rating':     result.sort((a, b) => b.rating - a.rating); break
      default: break
    }

    return result
  }, [query, selectedCategory, sortBy])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="section-title mb-2">
          {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name}
        </h1>
        <p className="text-gray-500 font-body">
          {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
          {query && <> for <span className="text-primary-600 font-medium">"{query}"</span></>}
        </p>
      </div>

      {/* Filters bar */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8 p-4 bg-gray-50 rounded-2xl border border-gray-100">
        <SlidersHorizontal size={18} className="text-gray-400 hidden sm:block flex-shrink-0" />

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap flex-1">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={clsx(
                'px-3 py-1.5 rounded-lg text-sm font-display font-medium transition-all duration-150',
                selectedCategory === cat.id
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600'
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="text-sm font-display font-medium border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-700"
        >
          {sortOptions.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Active query chip */}
      {query && (
        <div className="flex items-center gap-2 mb-6">
          <span className="text-sm text-gray-500 font-body">Searching:</span>
          <span className="flex items-center gap-1.5 bg-primary-50 text-primary-700 border border-primary-200 px-3 py-1 rounded-full text-sm font-display font-medium">
            {query}
            <button onClick={() => setQuery('')} className="hover:text-primary-900">
              <X size={14} />
            </button>
          </span>
        </div>
      )}

      <ProductGrid products={filtered} />
    </div>
  )
}
