import { Link } from 'react-router-dom'
import { ShoppingCart, Star, Eye } from 'lucide-react'
import { useCartStore } from '../../store/cartStore'
import toast from 'react-hot-toast'
import clsx from 'clsx'

export default function ProductCard({ product }) {
  const { addItem } = useCartStore()

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  const handleAddToCart = (e) => {
    e.preventDefault()
    if (!product.inStock) return
    addItem(product)
    toast.success(`${product.name} added to cart!`)
  }

  return (
    <Link to={`/products/${product.id}`} className="card group block overflow-hidden animate-fade-in">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badge */}
        {product.badge && (
          <span className={clsx('badge absolute top-3 left-3', product.badgeColor)}>
            {product.badge}
          </span>
        )}
        {/* Discount */}
        {discount && (
          <span className="badge absolute top-3 right-3 bg-red-500 text-white">
            -{discount}%
          </span>
        )}
        {/* Overlay actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={clsx(
              'flex items-center gap-2 px-4 py-2 rounded-lg font-display font-semibold text-sm shadow-lg transition-all duration-200 translate-y-2 group-hover:translate-y-0',
              product.inStock
                ? 'bg-primary-600 text-white hover:bg-primary-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            )}
          >
            <ShoppingCart size={15} />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
          <span className="bg-white text-gray-700 p-2 rounded-lg shadow-lg translate-y-2 group-hover:translate-y-0 transition-all duration-200">
            <Eye size={15} />
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs font-display font-medium text-primary-600 uppercase tracking-widest mb-1">
          {product.category}
        </p>
        <h3 className="font-display font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={13}
                className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 font-body">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-lg text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="font-body text-sm text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
