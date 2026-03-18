import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Shield, Truck, Headphones, Star } from 'lucide-react'
import { getFeaturedProducts } from '../data/products'
import ProductCard from '../components/product/ProductCard'

const features = [
  { icon: Truck, title: 'Free Shipping', desc: 'On all orders over $99' },
  { icon: Shield, title: '2-Year Warranty', desc: 'Full coverage on all products' },
  { icon: Headphones, title: '24/7 Support', desc: 'Real humans, always available' },
  { icon: Zap, title: 'Fast Delivery', desc: '2-3 business days standard' },
]

const testimonials = [
  { name: 'Alex M.', rating: 5, text: 'Best electronics store online. The ProBook arrived in perfect condition and runs flawlessly.', product: 'ProBook Ultra X1' },
  { name: 'Sarah K.', rating: 5, text: 'The SoundWave headphones are incredible. ANC is top-tier. Will definitely shop here again.', product: 'SoundWave ANC Pro' },
  { name: 'James T.', rating: 5, text: 'Super fast shipping and great packaging. The monitor is gorgeous — colors are spot on.', product: 'PixelView 27"' },
]

export default function HomePage() {
  const featured = getFeaturedProducts()

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-900 via-primary-950 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-indigo-600 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-36">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-primary-600/20 border border-primary-500/30 text-primary-300 px-4 py-1.5 rounded-full text-sm font-display font-medium mb-6">
              <Zap size={14} /> New arrivals just dropped
            </span>
            <h1 className="font-display font-bold text-5xl md:text-7xl leading-tight mb-6">
              Power Your
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-indigo-400"> World</span>
            </h1>
            <p className="font-body text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
              Premium electronics, curated for performance. From cutting-edge laptops to studio-quality audio — we stock only the best.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products" className="btn-primary text-base px-8 py-4 flex items-center justify-center gap-2 group">
                Shop Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/products?category=laptops" className="btn-secondary border-white/30 text-white hover:bg-white/10 hover:border-white text-base px-8 py-4 text-center">
                View Laptops
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gray-100">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-4 p-6 md:p-8">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-primary-600" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-gray-900">{title}</p>
                  <p className="font-body text-xs text-gray-500 mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm font-display font-semibold text-primary-600 uppercase tracking-widest mb-2">Handpicked For You</p>
            <h2 className="section-title">Featured Products</h2>
          </div>
          <Link to="/products" className="hidden sm:flex items-center gap-2 text-sm font-display font-semibold text-primary-600 hover:text-primary-700 transition-colors group">
            View all
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
        <div className="sm:hidden text-center mt-8">
          <Link to="/products" className="btn-secondary">View All Products</Link>
        </div>
      </section>

      {/* Category Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/products?category=laptops" className="relative overflow-hidden rounded-2xl h-64 group">
            <img src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80" alt="Laptops" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10 flex items-end p-8">
              <div>
                <p className="text-white/70 text-sm font-body mb-1">Starting at $899</p>
                <h3 className="font-display font-bold text-2xl text-white mb-2">Laptops & Notebooks</h3>
                <span className="flex items-center gap-1 text-sm text-white font-display font-medium group-hover:gap-2 transition-all">
                  Shop now <ArrowRight size={15} />
                </span>
              </div>
            </div>
          </Link>
          <Link to="/products?category=audio" className="relative overflow-hidden rounded-2xl h-64 group">
            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80" alt="Audio" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10 flex items-end p-8">
              <div>
                <p className="text-white/70 text-sm font-body mb-1">Starting at $179</p>
                <h3 className="font-display font-bold text-2xl text-white mb-2">Premium Audio</h3>
                <span className="flex items-center gap-1 text-sm text-white font-display font-medium group-hover:gap-2 transition-all">
                  Shop now <ArrowRight size={15} />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-display font-semibold text-primary-400 uppercase tracking-widest mb-3">Customer Reviews</p>
            <h2 className="font-display font-bold text-3xl text-white">Loved by 10,000+ customers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, rating, text, product }) => (
              <div key={name} className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
                <div className="flex mb-3">
                  {[...Array(rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="font-body text-gray-300 text-sm leading-relaxed mb-4">"{text}"</p>
                <div>
                  <p className="font-display font-semibold text-white text-sm">{name}</p>
                  <p className="text-xs text-gray-500 font-body">Purchased: {product}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
