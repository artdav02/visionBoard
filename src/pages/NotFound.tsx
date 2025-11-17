import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Home, ArrowLeft, ShoppingBag } from 'lucide-react'
import Footer from '../components/Footer'

const NotFound: React.FC = () => {
  const navigate = useNavigate()

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-stone-50 to-neutral-100 flex items-center justify-center pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            {/* 404 Number */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              className="mb-8"
            >
              <h1 className="text-9xl md:text-[12rem] font-bold text-stone-900 leading-none">
                404
              </h1>
            </motion.div>

            {/* Error Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
                Page Not Found
              </h2>
              <p className="text-xl text-stone-600 max-w-2xl mx-auto">
                Oops! The page you're looking for doesn't exist or has been moved.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/')}
                className="px-8 py-4 bg-stone-900 text-white rounded-xl font-semibold text-lg hover:bg-stone-800 transition-all flex items-center gap-2 shadow-lg"
              >
                <Home size={20} />
                Back to Home
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(-1)}
                className="px-8 py-4 bg-white text-stone-900 rounded-xl font-semibold text-lg border-2 border-stone-300 hover:border-stone-400 transition-all flex items-center gap-2"
              >
                <ArrowLeft size={20} />
                Go Back
              </motion.button>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-16"
            >
              <p className="text-stone-600 mb-6 font-medium">Popular Pages:</p>
              <div className="flex flex-wrap justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/products')}
                  className="px-6 py-3 bg-white text-stone-700 rounded-lg font-medium border border-stone-300 hover:border-stone-400 hover:bg-stone-50 transition-all flex items-center gap-2"
                >
                  <ShoppingBag size={18} />
                  Products
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/design-your-own')}
                  className="px-6 py-3 bg-white text-stone-700 rounded-lg font-medium border border-stone-300 hover:border-stone-400 hover:bg-stone-50 transition-all"
                >
                  Design Your Own
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/about')}
                  className="px-6 py-3 bg-white text-stone-700 rounded-lg font-medium border border-stone-300 hover:border-stone-400 hover:bg-stone-50 transition-all"
                >
                  About Us
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/contact')}
                  className="px-6 py-3 bg-white text-stone-700 rounded-lg font-medium border border-stone-300 hover:border-stone-400 hover:bg-stone-50 transition-all"
                >
                  Contact
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default NotFound

