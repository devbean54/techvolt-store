import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShoppingBag, Minus, Plus, Trash2, ArrowLeft,
  Tag, Truck, Lock, CreditCard, ChevronRight
} from 'lucide-react'
import { useCartStore } from '../store/cartStore'
import toast from 'react-hot-toast'
import clsx from 'clsx'

const SHIPPING_THRESHOLD = 99
const TAX_RATE = 0.08

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore()
  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(null)
  const [checkoutStep, setCheckoutStep] = useState('cart') // cart | shipping | payment | success
  const [shippingForm, setShippingForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'US'
  })
  const [paymentForm, setPaymentForm] = useState({
    cardName: '', cardNumber: '', expiry: '', cvv: ''
  })
  const [processing, setProcessing] = useState(false)

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const discount = couponApplied ? subtotal * couponApplied.rate : 0
  const discountedSubtotal = subtotal - discount
  const shipping = discountedSubtotal >= SHIPPING_THRESHOLD ? 0 : 9.99
  const tax = discountedSubtotal * TAX_RATE
  const total = discountedSubtotal + shipping + tax

  const handleApplyCoupon = () => {
    const coupons = { TECHVOLT10: { rate: 0.10, label: '10% off' }, SAVE20: { rate: 0.20, label: '20% off' } }
    const found = coupons[coupon.toUpperCase()]
    if (found) {
      setCouponApplied({ ...found, code: coupon.toUpperCase() })
      toast.success(`Coupon applied: ${found.label}!`)
    } else {
      toast.error('Invalid coupon code')
    }
  }

  const handleShippingSubmit = (e) => {
    e.preventDefault()
    const required = ['firstName', 'lastName', 'email', 'address', 'city', 'state', 'zip']
    const missing = required.filter(k => !shippingForm[k].trim())
    if (missing.length) { toast.error('Please fill in all required fields'); return }
    setCheckoutStep('payment')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePaymentSubmit = async (e) => {
    e.preventDefault()
    if (!paymentForm.cardName || !paymentForm.cardNumber || !paymentForm.expiry || !paymentForm.cvv) {
      toast.error('Please fill in all payment details'); return
    }
    setProcessing(true)
    await new Promise(r => setTimeout(r, 2000)) // simulate payment
    setProcessing(false)
    clearCart()
    setCheckoutStep('success')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const formatCard = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  const formatExpiry = (val) => {
    const v = val.replace(/\D/g, '').slice(0, 4)
    return v.length >= 2 ? v.slice(0, 2) + '/' + v.slice(2) : v
  }

  if (checkoutStep === 'success') {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="font-display font-bold text-3xl text-gray-900 mb-3">Order Confirmed!</h1>
        <p className="font-body text-gray-500 mb-2">Thank you for your purchase.</p>
        <p className="font-body text-gray-500 mb-8">A confirmation email has been sent to <strong>{shippingForm.email || 'your email'}</strong>.</p>
        <div className="card p-6 text-left mb-8 space-y-2">
          <p className="text-sm font-body text-gray-500">Estimated delivery</p>
          <p className="font-display font-bold text-gray-900">3–5 Business Days</p>
        </div>
        <Link to="/products" className="btn-primary inline-flex items-center gap-2">
          <ShoppingBag size={18} /> Continue Shopping
        </Link>
      </div>
    )
  }

  if (items.length === 0 && checkoutStep === 'cart') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-4 animate-fade-in">
        <ShoppingBag size={64} className="text-gray-200" />
        <h2 className="font-display font-bold text-2xl text-gray-800">Your cart is empty</h2>
        <p className="font-body text-gray-400">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn-primary mt-2">Browse Products</Link>
      </div>
    )
  }

  // Checkout progress steps
  const steps = ['cart', 'shipping', 'payment']
  const stepLabels = ['Cart', 'Shipping', 'Payment']

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <h1 className="font-display font-bold text-3xl text-gray-900 mb-2">Checkout</h1>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-10">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div className={clsx(
              'flex items-center gap-2 text-sm font-display font-semibold',
              checkoutStep === step ? 'text-primary-600' : steps.indexOf(checkoutStep) > i ? 'text-green-600' : 'text-gray-400'
            )}>
              <div className={clsx(
                'w-7 h-7 rounded-full flex items-center justify-center text-xs border-2 transition-all',
                checkoutStep === step ? 'border-primary-600 bg-primary-600 text-white' :
                steps.indexOf(checkoutStep) > i ? 'border-green-500 bg-green-500 text-white' :
                'border-gray-300 text-gray-400'
              )}>
                {steps.indexOf(checkoutStep) > i ? '✓' : i + 1}
              </div>
              {stepLabels[i]}
            </div>
            {i < steps.length - 1 && <ChevronRight size={16} className="text-gray-300" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-2">

          {/* CART STEP */}
          {checkoutStep === 'cart' && (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="card p-5 flex gap-5 animate-fade-in">
                  <Link to={`/products/${item.id}`}>
                    <img src={item.image} alt={item.name} className="w-24 h-20 object-cover rounded-xl flex-shrink-0" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="text-xs font-display font-semibold text-primary-600 uppercase tracking-widest mb-0.5">{item.category}</p>
                        <Link to={`/products/${item.id}`} className="font-display font-bold text-gray-900 hover:text-primary-600 transition-colors">
                          {item.name}
                        </Link>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2 border border-gray-200 rounded-xl p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-7 text-center font-display font-bold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-bold text-lg text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                        {item.quantity > 1 && <p className="text-xs text-gray-400">${item.price.toFixed(2)} each</p>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Coupon */}
              <div className="card p-5">
                <p className="font-display font-semibold text-sm text-gray-700 mb-3 flex items-center gap-2">
                  <Tag size={15} /> Have a coupon?
                  <span className="font-body font-normal text-gray-400 text-xs">(Try: TECHVOLT10 or SAVE20)</span>
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={coupon}
                    onChange={e => setCoupon(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                    placeholder="Enter coupon code"
                    disabled={!!couponApplied}
                    className="input-field flex-1 py-2.5 text-sm"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    disabled={!!couponApplied || !coupon.trim()}
                    className="btn-secondary py-2.5 px-5 text-sm disabled:opacity-50"
                  >
                    Apply
                  </button>
                </div>
                {couponApplied && (
                  <p className="text-green-600 text-sm font-display font-semibold mt-2 flex items-center gap-1">
                    ✓ {couponApplied.label} applied
                    <button onClick={() => { setCouponApplied(null); setCoupon('') }} className="text-gray-400 hover:text-gray-600 ml-2 font-normal text-xs">(remove)</button>
                  </p>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <Link to="/products" className="btn-ghost flex items-center gap-2 text-sm">
                  <ArrowLeft size={15} /> Continue Shopping
                </Link>
                <button onClick={() => { setCheckoutStep('shipping'); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="btn-primary flex-1">
                  Proceed to Shipping
                </button>
              </div>
            </div>
          )}

          {/* SHIPPING STEP */}
          {checkoutStep === 'shipping' && (
            <form onSubmit={handleShippingSubmit} className="card p-6 space-y-5 animate-fade-in">
              <h2 className="font-display font-bold text-xl text-gray-900">Shipping Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">First Name *</label>
                  <input className="input-field" value={shippingForm.firstName} onChange={e => setShippingForm(f => ({ ...f, firstName: e.target.value }))} required />
                </div>
                <div>
                  <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">Last Name *</label>
                  <input className="input-field" value={shippingForm.lastName} onChange={e => setShippingForm(f => ({ ...f, lastName: e.target.value }))} required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">Email *</label>
                <input type="email" className="input-field" value={shippingForm.email} onChange={e => setShippingForm(f => ({ ...f, email: e.target.value }))} required />
              </div>
              <div>
                <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">Phone</label>
                <input type="tel" className="input-field" value={shippingForm.phone} onChange={e => setShippingForm(f => ({ ...f, phone: e.target.value }))} />
              </div>
              <div>
                <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">Address *</label>
                <input className="input-field" placeholder="Street address" value={shippingForm.address} onChange={e => setShippingForm(f => ({ ...f, address: e.target.value }))} required />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">City *</label>
                  <input className="input-field" value={shippingForm.city} onChange={e => setShippingForm(f => ({ ...f, city: e.target.value }))} required />
                </div>
                <div>
                  <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">State *</label>
                  <input className="input-field" value={shippingForm.state} onChange={e => setShippingForm(f => ({ ...f, state: e.target.value }))} required />
                </div>
                <div>
                  <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">ZIP *</label>
                  <input className="input-field" value={shippingForm.zip} onChange={e => setShippingForm(f => ({ ...f, zip: e.target.value }))} required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">Shipping Method</label>
                <div className="space-y-2">
                  {[
                    { id: 'standard', label: 'Standard Shipping', sub: '3–5 business days', price: subtotal >= SHIPPING_THRESHOLD ? 'Free' : '$9.99' },
                    { id: 'express', label: 'Express Shipping', sub: '1–2 business days', price: '$19.99' },
                  ].map(opt => (
                    <label key={opt.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-primary-400 transition-colors has-[:checked]:border-primary-500 has-[:checked]:bg-primary-50">
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shipping" defaultChecked={opt.id === 'standard'} className="accent-primary-600" />
                        <div>
                          <p className="font-display font-semibold text-sm text-gray-900">{opt.label}</p>
                          <p className="text-xs text-gray-500 font-body">{opt.sub}</p>
                        </div>
                      </div>
                      <span className="font-display font-bold text-sm text-primary-600">{opt.price}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setCheckoutStep('cart')} className="btn-ghost flex items-center gap-2 text-sm">
                  <ArrowLeft size={15} /> Back
                </button>
                <button type="submit" className="btn-primary flex-1">Continue to Payment</button>
              </div>
            </form>
          )}

          {/* PAYMENT STEP */}
          {checkoutStep === 'payment' && (
            <form onSubmit={handlePaymentSubmit} className="card p-6 space-y-5 animate-fade-in">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-xl text-gray-900">Payment Details</h2>
                <div className="flex items-center gap-1 text-xs text-gray-500 font-body">
                  <Lock size={12} className="text-green-500" /> Secured by SSL
                </div>
              </div>
              <div className="flex gap-2 p-3 bg-blue-50 border border-blue-100 rounded-xl">
                <CreditCard size={16} className="text-blue-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-blue-600 font-body">This is a demo. Use any card details — no real charges will be made.</p>
              </div>
              <div>
                <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">Name on Card *</label>
                <input className="input-field" placeholder="John Doe" value={paymentForm.cardName} onChange={e => setPaymentForm(f => ({ ...f, cardName: e.target.value }))} required />
              </div>
              <div>
                <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">Card Number *</label>
                <input
                  className="input-field font-mono"
                  placeholder="1234 5678 9012 3456"
                  value={paymentForm.cardNumber}
                  onChange={e => setPaymentForm(f => ({ ...f, cardNumber: formatCard(e.target.value) }))}
                  maxLength={19}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">Expiry *</label>
                  <input
                    className="input-field font-mono"
                    placeholder="MM/YY"
                    value={paymentForm.expiry}
                    onChange={e => setPaymentForm(f => ({ ...f, expiry: formatExpiry(e.target.value) }))}
                    maxLength={5}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-display font-semibold text-gray-700 mb-1.5">CVV *</label>
                  <input
                    className="input-field font-mono"
                    placeholder="123"
                    value={paymentForm.cvv}
                    onChange={e => setPaymentForm(f => ({ ...f, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                    maxLength={4}
                    required
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setCheckoutStep('shipping')} className="btn-ghost flex items-center gap-2 text-sm">
                  <ArrowLeft size={15} /> Back
                </button>
                <button type="submit" disabled={processing} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  {processing ? (
                    <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
                  ) : (
                    <><Lock size={15} /> Pay ${total.toFixed(2)}</>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24 space-y-4">
            <h3 className="font-display font-bold text-lg text-gray-900">Order Summary</h3>

            {/* Items list */}
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {items.map(item => (
                <div key={item.id} className="flex gap-3">
                  <div className="relative flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-12 h-10 object-cover rounded-lg" />
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center font-display font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-semibold text-xs text-gray-800 truncate">{item.name}</p>
                    <p className="font-body text-xs text-gray-500">${item.price.toFixed(2)} × {item.quantity}</p>
                  </div>
                  <p className="font-display font-bold text-sm text-gray-900 flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <hr className="border-gray-100" />

            {/* Totals */}
            <div className="space-y-2.5 text-sm font-body">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({couponApplied.label})</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span className="flex items-center gap-1">
                  <Truck size={13} /> Shipping
                </span>
                <span>{shipping === 0 ? <span className="text-green-600 font-semibold">Free</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <hr className="border-gray-100" />
              <div className="flex justify-between font-display font-bold text-lg text-gray-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {shipping > 0 && (
              <p className="text-xs text-gray-400 font-body text-center">
                Add ${(SHIPPING_THRESHOLD - discountedSubtotal).toFixed(2)} more for free shipping
              </p>
            )}

            {/* Accepted payments */}
            <div className="flex items-center justify-center gap-2 pt-1">
              {['VISA', 'MC', 'AMEX', 'PP'].map(card => (
                <span key={card} className="px-2 py-1 bg-gray-100 rounded text-xs font-mono font-bold text-gray-500">{card}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
