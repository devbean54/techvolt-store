import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, ArrowLeft, Star, Check, Truck, Shield, RefreshCw, Minus, Plus, ChevronRight } from 'lucide-react'
import { getProductById, products } from '../data/products'
import { useCartStore } from '../store/cartStore'
import ProductCard from '../components/product/ProductCard'
import toast from 'react-hot-toast'
import clsx from 'clsx'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)
  const { addItem, openCart } = useCartStore()

  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <h2 className="font-display font-bold text-2xl text-gray-800">Product not found</h2>
        <Link to="/products" className="btn-primary">Back to Products</Link>
      </div>
    )
  }

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    addItem(product, quantity)
    setAddedToCart(true)
    toast.success(`${product.name} added to cart!`)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleBuyNow = () => {
    addItem(product, quantity)
    navigate('/cart')
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm font-body text-gray-400 mb-8">
        <Link to="/" className="hover:text-gray-700 transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link to="/products" className="hover:text-gray-700 transition-colors">Products</Link>
        <ChevronRight size={14} />
        <Link to={`/products?category=${product.category}`} className="hover:text-gray-700 transition-colors capitalize">{product.category}</Link>
        <ChevronRight size={14} />
        <span className="text-gray-700 font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gray-50 border border-gray-100">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={clsx(
                    'w-20 h-16 rounded-xl overflow-hidden border-2 transition-all duration-150',
                    selectedImage === i ? 'border-primary-500 shadow-md' : 'border-transparent hover:border-gray-300'
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="animate-slide-up">
          {/* Badge + Category */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-display font-semibold text-primary-600 uppercase tracking-widest">{product.category}</span>
            {product.badge && (
              <span className={clsx('badge', product.badgeColor)}>{product.badge}</span>
            )}
          </div>

          <h1 className="font-display font-bold text-3xl md:text-4xl text-gray-900 mb-4 leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'} />
              ))}
            </div>
            <span className="font-display font-semibold text-gray-800">{product.rating}</span>
            <span className="text-gray-400 font-body text-sm">({product.reviewCount} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="font-display font-bold text-4xl text-gray-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <>
                <span className="font-body text-lg text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                <span className="badge bg-red-100 text-red-600">-{discount}%</span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="font-body text-gray-600 leading-relaxed mb-8 text-base">
            {product.description}
          </p>

          {/* Stock Status */}
          <div className={clsx(
            'flex items-center gap-2 mb-6 text-sm font-display font-semibold',
            product.inStock ? 'text-green-600' : 'text-red-500'
          )}>
            <div className={clsx('w-2 h-2 rounded-full', product.inStock ? 'bg-green-500' : 'bg-red-400')} />
            {product.inStock ? 'In Stock — Ready to ship' : 'Out of Stock'}
          </div>

          {/* Quantity */}
          {product.inStock && (
            <div className="flex items-center gap-4 mb-6">
              <span className="font-display font-medium text-gray-700 text-sm">Quantity</span>
              <div className="flex items-center gap-2 border border-gray-200 rounded-xl p-1">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
                  disabled={quantity <= 1}
                >
                  <Minus size={15} />
                </button>
                <span className="w-8 text-center font-display font-bold text-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>
          )}

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={clsx(
                'btn-primary flex-1 flex items-center justify-center gap-2 py-4 text-base transition-all duration-200',
                addedToCart && 'bg-green-600 hover:bg-green-700'
              )}
            >
              {addedToCart ? <><Check size={18} /> Added!</> : <><ShoppingCart size={18} /> Add to Cart</>}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="btn-secondary flex-1 py-4 text-base"
            >
              Buy Now
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50 rounded-2xl">
            {[
              { icon: Truck, label: 'Free Shipping', sub: 'Over $99' },
              { icon: Shield, label: '2-Year Warranty', sub: 'Full coverage' },
              { icon: RefreshCw, label: '30-Day Returns', sub: 'Hassle-free' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex flex-col items-center text-center gap-1.5">
                <div className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center">
                  <Icon size={16} className="text-primary-600" />
                </div>
                <p className="font-display font-semibold text-xs text-gray-800">{label}</p>
                <p className="font-body text-xs text-gray-400">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Specs */}
      <div className="mb-20">
        <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">Specifications</h2>
        <div className="card overflow-hidden">
          <table className="w-full">
            <tbody>
              {Object.entries(product.specs).map(([key, value], i) => (
                <tr key={key} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 font-display font-semibold text-sm text-gray-700 w-40">{key}</td>
                  <td className="px-6 py-4 font-body text-sm text-gray-600">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display font-bold text-2xl text-gray-900">Related Products</h2>
            <Link to={`/products?category=${product.category}`} className="text-sm font-display font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1">
              View all <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  )
}
