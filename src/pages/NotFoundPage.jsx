import { Link } from 'react-router-dom'
import { Zap, ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 animate-fade-in">
      <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
        <Zap size={40} className="text-primary-600" />
      </div>
      <h1 className="font-display font-bold text-8xl text-gray-100 mb-2 select-none">404</h1>
      <h2 className="font-display font-bold text-2xl text-gray-800 mb-3">Page not found</h2>
      <p className="font-body text-gray-400 max-w-sm mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-3">
        <Link to="/" className="btn-primary flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <Link to="/products" className="btn-secondary">Browse Products</Link>
      </div>
    </div>
  )
}
