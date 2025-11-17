import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { CheckCircle, Package, Mail, MapPin, ArrowRight, Home, Heart, Sparkles, Gift } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'
import Footer from '../components/Footer'

interface OrderData {
  shippingAddress: {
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
  items: Array<{
    id: string
    name: string
    price: number
    quantity: number
  }>
  total: number
  orderNumber: string
}

const OrderConfirmation: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { clearCart, items } = useCart()
  const { isAuthenticated, addOrder } = useAuth()
  const [orderData, setOrderData] = useState<OrderData | null>(null)
  const [hasClearedCart, setHasClearedCart] = useState(false)
  const [hasSavedOrder, setHasSavedOrder] = useState(false)

  // Early return if not on the correct route
  if (location.pathname !== '/order-confirmation') {
    return null
  }

  useEffect(() => {
    const savedOrder = sessionStorage.getItem('currentOrder')
    if (savedOrder) {
      try {
        const parsedOrder = JSON.parse(savedOrder)
        setOrderData(parsedOrder)
        
        // Save order to user's order history if logged in
        if (isAuthenticated && !hasSavedOrder) {
          addOrder({
            items: parsedOrder.items.map((item: any) => ({
              id: item.id,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
              image: item.image
            })),
            total: parsedOrder.total,
            status: 'pending',
            shippingAddress: {
              name: parsedOrder.shippingAddress.fullName,
              email: parsedOrder.shippingAddress.email,
              phone: parsedOrder.shippingAddress.phone,
              address: `${parsedOrder.shippingAddress.addressLine1}${parsedOrder.shippingAddress.addressLine2 ? `, ${parsedOrder.shippingAddress.addressLine2}` : ''}`,
              city: parsedOrder.shippingAddress.city,
              zipCode: parsedOrder.shippingAddress.zipCode,
              country: parsedOrder.shippingAddress.country
            }
          })
          setHasSavedOrder(true)
        }
        
        // Clear cart only once after order data is loaded
        if (!hasClearedCart) {
          clearCart()
          setHasClearedCart(true)
        }
      } catch (error) {
        console.error('Error parsing order data:', error)
        sessionStorage.removeItem('currentOrder')
        navigate('/', { replace: true })
      }
    } else {
      // If no order data, redirect to home
      navigate('/', { replace: true })
    }
  }, [navigate, clearCart, hasClearedCart, isAuthenticated, addOrder, hasSavedOrder])

  if (!orderData) {
    return null
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-stone-50 via-purple-50/30 to-neutral-100 pt-24 pb-20 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="absolute bottom-20 right-10 w-96 h-96 bg-amber-300 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Thank You Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            {/* Success Icon with Animation */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                type: 'spring', 
                stiffness: 200, 
                damping: 15,
                delay: 0.2
              }}
              className="relative inline-block mb-8"
            >
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-2xl">
                <CheckCircle className="w-16 h-16 text-white" strokeWidth={3} />
              </div>
              {/* Sparkle Effects */}
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-2 -right-2"
              >
                <Sparkles className="w-8 h-8 text-amber-400" />
              </motion.div>
              <motion.div
                animate={{ 
                  rotate: [360, 0],
                  scale: [1, 1.3, 1]
                }}
                transition={{ 
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute -bottom-2 -left-2"
              >
                <Sparkles className="w-6 h-6 text-purple-400" />
              </motion.div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-stone-900 mb-6"
            >
              Thank You!{' '}
              <motion.span
                animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                transition={{ 
                  duration: 0.5,
                  delay: 0.8,
                  repeat: 1
                }}
                className="inline-block"
              >
                🎉
              </motion.span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl text-stone-700 mb-4"
            >
              We're thrilled to have you, <span className="font-semibold text-stone-900">{orderData.shippingAddress.fullName}</span>!
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-stone-200"
            >
              <Gift className="w-5 h-5 text-stone-600" />
              <p className="text-stone-700">
                Order Number: <span className="font-bold text-stone-900">{orderData.orderNumber}</span>
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 text-lg text-stone-600 max-w-2xl mx-auto"
            >
              Your order has been confirmed and we're already preparing it for you!
            </motion.p>
          </motion.div>

          {/* Order Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-stone-200 mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-stone-100 rounded-lg">
                <Package className="w-6 h-6 text-stone-700" />
              </div>
              <h2 className="text-2xl font-bold text-stone-900">Order Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Shipping Address */}
              <div>
                <h3 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Shipping Address
                </h3>
                <div className="text-stone-700 space-y-1">
                  <p className="font-medium">{orderData.shippingAddress.fullName}</p>
                  <p>{orderData.shippingAddress.addressLine1}</p>
                  {orderData.shippingAddress.addressLine2 && (
                    <p>{orderData.shippingAddress.addressLine2}</p>
                  )}
                  <p>
                    {orderData.shippingAddress.city}, {orderData.shippingAddress.state}{' '}
                    {orderData.shippingAddress.zipCode}
                  </p>
                  <p>{orderData.shippingAddress.country}</p>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Contact Information
                </h3>
                <div className="text-stone-700 space-y-1">
                  <p>{orderData.shippingAddress.email}</p>
                  <p>{orderData.shippingAddress.phone}</p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div>
              <h3 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Order Items
              </h3>
              <div className="space-y-3">
                {orderData.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-stone-50 rounded-lg"
                  >
                    <div>
                      <p className="font-semibold text-stone-900">{item.name}</p>
                      <p className="text-sm text-stone-600">Quantity: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-stone-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Total */}
            <div className="border-t border-stone-200 pt-6 mt-6">
              <div className="flex justify-between items-baseline">
                <span className="text-xl font-semibold text-stone-900">Total</span>
                <span className="text-3xl font-bold text-stone-900">
                  ${orderData.total.toFixed(2)}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-br from-purple-50 to-amber-50 rounded-xl p-8 border border-purple-200 mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Heart className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl font-bold text-stone-900">What Happens Next?</h3>
            </div>
            <div className="space-y-4 text-stone-700">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
                className="flex items-start gap-4 p-4 bg-white/60 rounded-lg backdrop-blur-sm"
              >
                <div className="p-2 bg-green-100 rounded-lg flex-shrink-0">
                  <Mail className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-stone-900 mb-1">Email Confirmation</p>
                  <p>
                    You'll receive an email confirmation at <strong className="text-stone-900">{orderData.shippingAddress.email}</strong> with
                    your order details and tracking information.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0 }}
                className="flex items-start gap-4 p-4 bg-white/60 rounded-lg backdrop-blur-sm"
              >
                <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                  <Package className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-stone-900 mb-1">Order Processing</p>
                  <p>
                    We'll process your order within 1-2 business days and send you a tracking number once it ships.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 }}
                className="flex items-start gap-4 p-4 bg-white/60 rounded-lg backdrop-blur-sm"
              >
                <div className="p-2 bg-amber-100 rounded-lg flex-shrink-0">
                  <Gift className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="font-semibold text-stone-900 mb-1">Delivery</p>
                  <p>
                    Expected delivery: <strong className="text-stone-900">5-7 business days</strong> (free shipping included).
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Appreciation Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-6 py-4 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-stone-200">
              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
              <p className="text-stone-700 font-medium">
                We appreciate your trust in <span className="font-bold text-stone-900">BOARDBASE®</span>
              </p>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/products')}
              className="flex-1 bg-gradient-to-r from-stone-900 to-stone-800 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              Continue Shopping
              <ArrowRight size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/')}
              className="flex-1 bg-white text-stone-900 py-4 rounded-xl font-semibold text-lg border-2 border-stone-300 hover:border-stone-400 hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Home size={20} />
              Back to Home
            </motion.button>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default OrderConfirmation

