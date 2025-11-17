import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { useCart } from '../contexts/CartContext'
import Footer from '../components/Footer'

const Cart: React.FC = () => {
  const navigate = useNavigate()
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems } = useCart()

  const handleRemoveItem = (itemId: string, itemName: string) => {
    removeItem(itemId)
    toast.success(
      <div className="flex items-center gap-3">
        <Trash2 className="w-5 h-5 text-red-600" />
        <div>
          <div className="font-semibold">Removed from Cart</div>
          <div className="text-sm text-stone-600">{itemName}</div>
        </div>
      </div>,
      {
        duration: 2000,
      }
    )
  }

  const handleUpdateQuantity = (itemId: string, newQuantity: number, itemName: string) => {
    if (newQuantity <= 0) {
      const item = items.find(i => i.id === itemId)
      if (item) {
        handleRemoveItem(itemId, itemName)
      }
      return
    }
    updateQuantity(itemId, newQuantity)
    toast.success(
      <div className="flex items-center gap-3">
        <div className="w-5 h-5 flex items-center justify-center">
          <span className="text-green-600 font-bold">{newQuantity}</span>
        </div>
        <div>
          <div className="font-semibold">Quantity Updated</div>
          <div className="text-sm text-stone-600">{itemName}</div>
        </div>
      </div>,
      {
        duration: 2000,
      }
    )
  }

  if (items.length === 0) {
    return (
      <>
        <div className="min-h-screen bg-gradient-to-br from-stone-50 to-neutral-100 pt-24 pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-12 text-center"
            >
              <ShoppingBag className="w-24 h-24 mx-auto mb-6 text-stone-300" />
              <h2 className="text-3xl font-bold text-stone-900 mb-4">Your cart is empty</h2>
              <p className="text-stone-600 mb-8">Start adding items to your cart to see them here</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/products')}
                className="px-8 py-4 bg-stone-900 text-white rounded-lg font-semibold hover:bg-stone-800 transition-colors inline-flex items-center gap-2"
              >
                Browse Products
                <ArrowRight size={20} />
              </motion.button>
            </motion.div>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-stone-50 to-neutral-100 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-2">Shopping Cart</h1>
            <p className="text-stone-600">{getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'}</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6 border border-stone-200"
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Item Image/Preview */}
                    <div className="w-full sm:w-32 h-32 bg-gradient-to-br from-stone-100 to-stone-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                      ) : (
                        <ShoppingBag className="w-12 h-12 text-stone-400" />
                      )}
                    </div>

                    {/* Item Details */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-stone-900 mb-2">{item.name}</h3>
                      {item.customization && (
                        <div className="text-sm text-stone-600 space-y-1 mb-3">
                          {item.customization.templateName && (
                            <div>Template: {item.customization.templateName}</div>
                          )}
                          {item.customization.size && (
                            <div>Size: {item.customization.size}</div>
                          )}
                          {item.customization.finish && (
                            <div>Finish: {item.customization.finish}</div>
                          )}
                          {item.customization.ledLights && (
                            <div className="text-amber-600">LED Lights included</div>
                          )}
                        </div>
                      )}
                      <div className="text-2xl font-bold text-stone-900 mb-4">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 border border-stone-300 rounded-lg">
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1, item.name)}
                            className="p-2 hover:bg-stone-100 transition-colors"
                          >
                            <Minus size={16} className="text-stone-700" />
                          </button>
                          <span className="px-4 py-2 font-semibold text-stone-900 min-w-[3rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1, item.name)}
                            className="p-2 hover:bg-stone-100 transition-colors"
                          >
                            <Plus size={16} className="text-stone-700" />
                          </button>
                        </div>
                        <button
                          onClick={() => handleRemoveItem(item.id, item.name)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-lg p-6 border border-stone-200 sticky top-24"
              >
                <h2 className="text-2xl font-bold text-stone-900 mb-6">Order Summary</h2>
                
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

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-stone-900 text-white py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 shadow-lg hover:bg-stone-800 transition-colors mb-4"
                >
                  Proceed to Checkout
                  <ArrowRight size={20} />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/products')}
                  className="w-full bg-white text-stone-900 py-4 rounded-xl font-semibold text-lg border-2 border-stone-300 hover:border-stone-400 transition-colors"
                >
                  Continue Shopping
                </motion.button>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-stone-200 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-stone-600">
                    <span className="text-green-600">✓</span>
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-stone-600">
                    <span className="text-green-600">✓</span>
                    <span>Free worldwide shipping</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-stone-600">
                    <span className="text-green-600">✓</span>
                    <span>30-day money-back guarantee</span>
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

export default Cart

