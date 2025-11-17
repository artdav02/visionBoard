import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { LogIn, User, ArrowRight, Lock, Shield } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import Footer from '../components/Footer'

const Checkout: React.FC = () => {
  const navigate = useNavigate()
  const { getTotalItems } = useCart()

  if (getTotalItems() === 0) {
    navigate('/cart')
    return null
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-stone-50 to-neutral-100 pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">Checkout</h1>
            <p className="text-xl text-stone-600">Choose how you'd like to proceed</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Login Option */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-8 border border-stone-200 hover:shadow-xl transition-shadow cursor-pointer group"
              onClick={() => navigate('/login?redirect=checkout')}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-stone-200 transition-colors">
                  <LogIn className="w-10 h-10 text-stone-700" />
                </div>
                <h2 className="text-2xl font-bold text-stone-900 mb-3">Log In</h2>
                <p className="text-stone-600 mb-6">
                  Sign in to your account for faster checkout and order tracking
                </p>
                <div className="space-y-2 mb-6 text-sm text-stone-600">
                  <div className="flex items-center gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Save your information</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Track your orders</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Access order history</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-stone-900 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-stone-800 transition-colors"
                >
                  Log In
                  <ArrowRight size={18} />
                </motion.button>
              </div>
            </motion.div>

            {/* Guest Checkout Option */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-8 border border-stone-200 hover:shadow-xl transition-shadow cursor-pointer group"
              onClick={() => navigate('/checkout/guest')}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-stone-200 transition-colors">
                  <User className="w-10 h-10 text-stone-700" />
                </div>
                <h2 className="text-2xl font-bold text-stone-900 mb-3">Continue as Guest</h2>
                <p className="text-stone-600 mb-6">
                  Check out quickly without creating an account
                </p>
                <div className="space-y-2 mb-6 text-sm text-stone-600">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-green-600" />
                    <span>Your data is protected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600">✓</span>
                    <span>No account required</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-stone-900 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-stone-800 transition-colors"
                >
                  Continue as Guest
                  <ArrowRight size={18} />
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Security Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 bg-stone-50 rounded-xl p-6 border border-stone-200"
          >
            <div className="flex items-start gap-4">
              <Shield className="w-6 h-6 text-stone-700 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-stone-900 mb-2">Secure Checkout</h3>
                <p className="text-sm text-stone-600">
                  Your payment information is encrypted and secure. We use industry-standard security measures to protect your data.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Checkout

