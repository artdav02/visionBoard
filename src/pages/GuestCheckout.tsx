import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, Mail, User, Phone, CreditCard, Check } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import Footer from '../components/Footer'

interface ShippingAddress {
  fullName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  zipCode: string
  country: string
}

const GuestCheckout: React.FC = () => {
  const navigate = useNavigate()
  const { items, getTotalPrice, getTotalItems, clearCart } = useCart()
  const [currentStep, setCurrentStep] = useState<'shipping' | 'review'>('shipping')
  const [formData, setFormData] = useState<ShippingAddress>({
    fullName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingAddress, string>>>({})

  if (getTotalItems() === 0) {
    navigate('/cart')
    return null
  }

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ShippingAddress, string>> = {}

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[\d\s\-\(\)]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number'
    }
    if (!formData.addressLine1.trim()) newErrors.addressLine1 = 'Address is required'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.state.trim()) newErrors.state = 'State is required'
    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'ZIP code is required'
    } else if (!/^\d{5}(-\d{4})?$/.test(formData.zipCode)) {
      newErrors.zipCode = 'Please enter a valid ZIP code'
    }
    if (!formData.country.trim()) newErrors.country = 'Country is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof ShippingAddress, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleContinue = () => {
    if (validateForm()) {
      setCurrentStep('review')
    }
  }

  const handlePlaceOrder = () => {
    // In a real app, this would send data to your backend/Stripe
    // For now, we'll just navigate to order confirmation
    const orderData = {
      shippingAddress: formData,
      items: items,
      total: getTotalPrice() * 1.08,
      orderNumber: `ORD-${Date.now()}`,
    }
    
    // Store order data temporarily (in real app, this would be in backend)
    sessionStorage.setItem('currentOrder', JSON.stringify(orderData))
    
    // Navigate to order confirmation
    // Cart will be cleared in OrderConfirmation component after it loads
    navigate('/order-confirmation')
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-stone-50 to-neutral-100 pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate('/checkout')}
            className="flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back to Checkout</span>
          </motion.button>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-4">
              <div className={`flex items-center gap-2 ${currentStep === 'shipping' ? 'text-stone-900' : 'text-stone-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep === 'shipping' ? 'bg-stone-900 text-white' : 'bg-stone-200 text-stone-600'
                }`}>
                  1
                </div>
                <span className="font-medium">Shipping Information</span>
              </div>
              <div className="w-16 h-1 bg-stone-200"></div>
              <div className={`flex items-center gap-2 ${currentStep === 'review' ? 'text-stone-900' : 'text-stone-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep === 'review' ? 'bg-stone-900 text-white' : 'bg-stone-200 text-stone-600'
                }`}>
                  2
                </div>
                <span className="font-medium">Review Order</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form/Content */}
            <div className="lg:col-span-2">
              {currentStep === 'shipping' ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-lg p-8 border border-stone-200"
                >
                  <h2 className="text-3xl font-bold text-stone-900 mb-6">Shipping Information</h2>

                  <div className="space-y-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange('fullName', e.target.value)}
                          className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 ${
                            errors.fullName ? 'border-red-500' : 'border-stone-300'
                          }`}
                          placeholder="John Doe"
                        />
                      </div>
                      {errors.fullName && (
                        <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 ${
                            errors.email ? 'border-red-500' : 'border-stone-300'
                          }`}
                          placeholder="john@example.com"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 ${
                            errors.phone ? 'border-red-500' : 'border-stone-300'
                          }`}
                          placeholder="(555) 123-4567"
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                      )}
                    </div>

                    {/* Address Line 1 */}
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        Address Line 1 <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
                        <input
                          type="text"
                          value={formData.addressLine1}
                          onChange={(e) => handleInputChange('addressLine1', e.target.value)}
                          className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 ${
                            errors.addressLine1 ? 'border-red-500' : 'border-stone-300'
                          }`}
                          placeholder="123 Main Street"
                        />
                      </div>
                      {errors.addressLine1 && (
                        <p className="text-red-500 text-sm mt-1">{errors.addressLine1}</p>
                      )}
                    </div>

                    {/* Address Line 2 */}
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">
                        Address Line 2 (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.addressLine2}
                        onChange={(e) => handleInputChange('addressLine2', e.target.value)}
                        className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900"
                        placeholder="Apartment, suite, etc."
                      />
                    </div>

                    {/* City, State, ZIP */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                          City <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 ${
                            errors.city ? 'border-red-500' : 'border-stone-300'
                          }`}
                          placeholder="New York"
                        />
                        {errors.city && (
                          <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                          State <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.state}
                          onChange={(e) => handleInputChange('state', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 ${
                            errors.state ? 'border-red-500' : 'border-stone-300'
                          }`}
                          placeholder="NY"
                        />
                        {errors.state && (
                          <p className="text-red-500 text-sm mt-1">{errors.state}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* ZIP Code */}
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                          ZIP Code <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.zipCode}
                          onChange={(e) => handleInputChange('zipCode', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 ${
                            errors.zipCode ? 'border-red-500' : 'border-stone-300'
                          }`}
                          placeholder="10001"
                        />
                        {errors.zipCode && (
                          <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>
                        )}
                      </div>

                      {/* Country */}
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                          Country <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formData.country}
                          onChange={(e) => handleInputChange('country', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 ${
                            errors.country ? 'border-red-500' : 'border-stone-300'
                          }`}
                        >
                          <option value="United States">United States</option>
                          <option value="Canada">Canada</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Australia">Australia</option>
                          <option value="Germany">Germany</option>
                          <option value="France">France</option>
                          <option value="Other">Other</option>
                        </select>
                        {errors.country && (
                          <p className="text-red-500 text-sm mt-1">{errors.country}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleContinue}
                    className="w-full mt-8 bg-stone-900 text-white py-4 rounded-lg font-semibold text-lg hover:bg-stone-800 transition-colors"
                  >
                    Continue to Review
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-lg p-8 border border-stone-200"
                >
                  <h2 className="text-3xl font-bold text-stone-900 mb-6">Review Your Order</h2>

                  {/* Shipping Address Review */}
                  <div className="mb-8 p-6 bg-stone-50 rounded-xl border border-stone-200">
                    <h3 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      Shipping Address
                    </h3>
                    <div className="text-stone-700 space-y-1">
                      <p className="font-medium">{formData.fullName}</p>
                      <p>{formData.addressLine1}</p>
                      {formData.addressLine2 && <p>{formData.addressLine2}</p>}
                      <p>{formData.city}, {formData.state} {formData.zipCode}</p>
                      <p>{formData.country}</p>
                      <p className="mt-2 text-stone-600">{formData.email}</p>
                      <p className="text-stone-600">{formData.phone}</p>
                    </div>
                    <button
                      onClick={() => setCurrentStep('shipping')}
                      className="mt-4 text-stone-600 hover:text-stone-900 text-sm font-medium"
                    >
                      Edit Address
                    </button>
                  </div>

                  {/* Order Items */}
                  <div className="mb-8">
                    <h3 className="font-semibold text-stone-900 mb-4">Order Items</h3>
                    <div className="space-y-4">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 p-4 bg-stone-50 rounded-lg">
                          <div className="w-16 h-16 bg-stone-200 rounded-lg flex items-center justify-center flex-shrink-0">
                            <CreditCard className="w-8 h-8 text-stone-400" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-stone-900">{item.name}</h4>
                            <p className="text-sm text-stone-600">Quantity: {item.quantity}</p>
                          </div>
                          <div className="text-lg font-bold text-stone-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handlePlaceOrder}
                    className="w-full bg-stone-900 text-white py-4 rounded-lg font-semibold text-lg hover:bg-stone-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <Check size={20} />
                    Place Order
                  </motion.button>
                </motion.div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl shadow-lg p-6 border border-stone-200 sticky top-24"
              >
                <h3 className="text-xl font-bold text-stone-900 mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal ({getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'})</span>
                    <span className="font-medium text-stone-900">${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Tax</span>
                    <span className="font-medium text-stone-900">${(getTotalPrice() * 0.08).toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-stone-200 pt-4 mb-6">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xl font-semibold text-stone-900">Total</span>
                    <span className="text-3xl font-bold text-stone-900">
                      ${(getTotalPrice() * 1.08).toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-stone-600">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Secure payment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Free shipping</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>30-day guarantee</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default GuestCheckout

