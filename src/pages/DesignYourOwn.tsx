import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Lightbulb, Image, Layout, Check, X, ShoppingCart, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useCart } from '../contexts/CartContext'

const DesignYourOwn: React.FC = () => {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null)
  const [isMounted, setIsMounted] = useState(false)
  const [customizationOptions, setCustomizationOptions] = useState({
    imageArrangement: 'cluster' as 'cluster' | 'prearranged',
    ledLights: false,
    mountingMethod: 'wall' as 'wall' | 'stand',
    size: 'medium' as 'small' | 'medium' | 'large',
    finish: 'glossy' as 'glossy' | 'matte'
  })

  const templates = [
    {
      id: 1,
      name: 'Modern Grid',
      description: 'Clean geometric layout perfect for showcasing multiple images',
      image: 'grid',
      gradient: 'from-purple-100 to-pink-100'
    },
    {
      id: 2,
      name: 'Collage Style',
      description: 'Artistic overlapping arrangement for creative displays',
      image: 'collage',
      gradient: 'from-blue-100 to-cyan-100'
    },
    {
      id: 3,
      name: 'Minimalist Frame',
      description: 'Elegant single focus design with subtle borders',
      image: 'frame',
      gradient: 'from-amber-100 to-orange-100'
    },
    {
      id: 4,
      name: 'Gallery Wall',
      description: 'Multiple frames in a sophisticated gallery arrangement',
      image: 'gallery',
      gradient: 'from-emerald-100 to-teal-100'
    },
    {
      id: 5,
      name: 'Mosaic Pattern',
      description: 'Dynamic pattern perfect for vibrant collections',
      image: 'mosaic',
      gradient: 'from-rose-100 to-pink-100'
    },
    {
      id: 6,
      name: 'Timeline Layout',
      description: 'Chronological arrangement ideal for memories',
      image: 'timeline',
      gradient: 'from-indigo-100 to-purple-100'
    }
  ]

  const handleTemplateSelect = (templateId: number) => {
    setSelectedTemplate(templateId)
    // Scroll to top when template is selected
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }, 100)
  }

  const handleBackToTemplates = () => {
    setSelectedTemplate(null)
    // Scroll to top when going back
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }, 100)
  }

  // Scroll to top on mount and ensure animations trigger
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
    // Small delay to ensure DOM is ready
    setTimeout(() => {
      setIsMounted(true)
    }, 100)
  }, [])

  const calculatePrice = () => {
    let basePrice = 49
    if (customizationOptions.ledLights) basePrice += 25
    if (customizationOptions.size === 'large') basePrice += 15
    if (customizationOptions.size === 'small') basePrice -= 10
    if (customizationOptions.finish === 'matte') basePrice += 5
    return basePrice
  }

  const handleAddToCart = () => {
    if (!selectedTemplate) return
    
    const selectedTemplateData = templates.find(t => t.id === selectedTemplate)
    if (!selectedTemplateData) return

    const itemId = `custom-${selectedTemplate}-${Date.now()}`
    addItem({
      id: itemId,
      name: `Custom ${selectedTemplateData.name} Board`,
      price: calculatePrice(),
      quantity: 1,
      customization: {
        templateId: selectedTemplate,
        templateName: selectedTemplateData.name,
        imageArrangement: customizationOptions.imageArrangement,
        ledLights: customizationOptions.ledLights,
        mountingMethod: customizationOptions.mountingMethod,
        size: customizationOptions.size,
        finish: customizationOptions.finish,
      },
    })
    
    // Show success notification
    toast.success(
      <div className="flex items-center gap-3">
        <ShoppingCart className="w-5 h-5 text-green-600" />
        <div>
          <div className="font-semibold">Added to Cart!</div>
          <div className="text-sm text-stone-600">
            {selectedTemplateData.name} Board - ${calculatePrice()}
          </div>
        </div>
      </div>,
      {
        duration: 3000,
      }
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-neutral-100 pt-20 md:pt-16">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-6 pb-4">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => selectedTemplate ? handleBackToTemplates() : navigate('/products')}
          className="flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back</span>
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        {!selectedTemplate ? (
          // Template Selection View
          <motion.div
            key="templates"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
          >
            {/* Hero Section */}
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold text-stone-900 mb-4">
                  Design Your Own Board
                </h1>
                <p className="text-xl text-stone-600 max-w-2xl mx-auto">
                  Choose a template that speaks to your style, then customize every detail to make it uniquely yours
                </p>
              </motion.div>
            </div>

            {/* Template Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {templates.map((template, index) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={isMounted ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "0px" }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group border-2 border-transparent hover:border-stone-300 transition-all duration-300"
                  onClick={() => handleTemplateSelect(template.id)}
                >
                  {/* Template Preview */}
                  <div className={`h-64 bg-gradient-to-br ${template.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center p-6">
                      <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 w-full h-full shadow-lg">
                        {/* Mock template preview */}
                        {template.image === 'grid' && (
                          <div className="grid grid-cols-3 gap-2 h-full">
                            {[...Array(9)].map((_, i) => (
                              <div key={i} className="bg-gradient-to-br from-purple-200 to-pink-200 rounded-lg"></div>
                            ))}
                          </div>
                        )}
                        {template.image === 'collage' && (
                          <div className="relative h-full">
                            <div className="absolute top-0 left-0 w-2/3 h-2/3 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-lg"></div>
                            <div className="absolute top-1/4 right-0 w-1/2 h-1/2 bg-gradient-to-br from-cyan-200 to-blue-200 rounded-lg"></div>
                            <div className="absolute bottom-0 left-1/4 w-1/3 h-1/3 bg-gradient-to-br from-blue-300 to-cyan-300 rounded-lg"></div>
                          </div>
                        )}
                        {template.image === 'frame' && (
                          <div className="h-full flex items-center justify-center">
                            <div className="w-3/4 h-3/4 border-4 border-stone-300 rounded-lg bg-gradient-to-br from-amber-200 to-orange-200"></div>
                          </div>
                        )}
                        {template.image === 'gallery' && (
                          <div className="grid grid-cols-2 gap-3 h-full">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="bg-gradient-to-br from-emerald-200 to-teal-200 rounded-lg border-2 border-white"></div>
                            ))}
                          </div>
                        )}
                        {template.image === 'mosaic' && (
                          <div className="grid grid-cols-4 gap-1 h-full">
                            {[...Array(16)].map((_, i) => (
                              <div key={i} className={`bg-gradient-to-br ${i % 2 === 0 ? 'from-rose-200 to-pink-200' : 'from-pink-200 to-rose-200'} rounded`}></div>
                            ))}
                          </div>
                        )}
                        {template.image === 'timeline' && (
                          <div className="flex flex-col gap-2 h-full">
                            {[...Array(5)].map((_, i) => (
                              <div key={i} className="flex-1 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-lg"></div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-md">
                      <span className="text-xs font-semibold text-stone-700">Template {template.id}</span>
                    </div>
                  </div>

                  {/* Template Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-stone-900 mb-2">{template.name}</h3>
                    <p className="text-stone-600 text-sm mb-4">{template.description}</p>
                    <div className="flex items-center gap-2 text-stone-500 group-hover:text-stone-700 transition-colors">
                      <span className="text-sm font-medium">Select Template</span>
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trust Section */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-stone-200"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-stone-900 mb-2">10,000+</div>
                  <div className="text-stone-600">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-stone-900 mb-2">4.9/5</div>
                  <div className="text-stone-600">Average Rating</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-stone-900 mb-2">Free</div>
                  <div className="text-stone-600">Shipping Worldwide</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          // Customization View
          <motion.div
            key="customization"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 lg:items-start">
              {/* Main Customization Panel */}
              <div className="lg:col-span-2 space-y-8">
                {/* Template Preview Section */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-8 border border-stone-200"
                >
                  <h2 className="text-2xl font-bold text-stone-900 mb-6">
                    {templates.find(t => t.id === selectedTemplate)?.name}
                  </h2>
                  <div className={`h-96 bg-gradient-to-br ${templates.find(t => t.id === selectedTemplate)?.gradient} rounded-xl p-6 flex items-center justify-center`}>
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-8 w-full h-full shadow-lg">
                      <div className="text-center text-stone-500 py-16">
                        <Image size={48} className="mx-auto mb-4 opacity-50" />
                        <p className="text-lg">Your design preview will appear here</p>
                        <p className="text-sm mt-2">Image upload coming soon</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Customization Options */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white rounded-2xl shadow-lg p-8 border border-stone-200 space-y-8"
                >
                  <h2 className="text-2xl font-bold text-stone-900">Customize Your Board</h2>

                  {/* Image Arrangement */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <label className="block text-lg font-semibold text-stone-900 mb-4">
                      Image Arrangement
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setCustomizationOptions({ ...customizationOptions, imageArrangement: 'cluster' })}
                        className={`p-6 rounded-xl border-2 transition-all ${
                          customizationOptions.imageArrangement === 'cluster'
                            ? 'border-stone-900 bg-stone-50'
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <Layout className="w-8 h-8 mx-auto mb-3 text-stone-700" />
                        <div className="font-semibold text-stone-900 mb-1">Cluster Layout</div>
                        <div className="text-sm text-stone-600">
                          Board with designated spaces for your images
                        </div>
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setCustomizationOptions({ ...customizationOptions, imageArrangement: 'prearranged' })}
                        className={`p-6 rounded-xl border-2 transition-all ${
                          customizationOptions.imageArrangement === 'prearranged'
                            ? 'border-stone-900 bg-stone-50'
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <Image className="w-8 h-8 mx-auto mb-3 text-stone-700" />
                        <div className="font-semibold text-stone-900 mb-1">Pre-Arranged</div>
                        <div className="text-sm text-stone-600">
                          Images already printed on acrylic board
                        </div>
                      </motion.button>
                    </div>
                  </motion.div>

                  {/* LED Lights */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <label className="block text-lg font-semibold text-stone-900 mb-4">
                      LED Lighting
                    </label>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCustomizationOptions({ ...customizationOptions, ledLights: !customizationOptions.ledLights })}
                      className={`w-full p-6 rounded-xl border-2 transition-all flex items-center justify-between ${
                        customizationOptions.ledLights
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${customizationOptions.ledLights ? 'bg-amber-100' : 'bg-stone-100'}`}>
                          <Lightbulb className={`w-6 h-6 ${customizationOptions.ledLights ? 'text-amber-600' : 'text-stone-600'}`} />
                        </div>
                        <div className="text-left">
                          <div className="font-semibold text-stone-900">Add LED Lights</div>
                          <div className="text-sm text-stone-600">Illuminate your board with premium LED lighting (+$25)</div>
                        </div>
                      </div>
                      {customizationOptions.ledLights ? (
                        <Check className="w-6 h-6 text-amber-600" />
                      ) : (
                        <div className="w-6 h-6 border-2 border-stone-300 rounded"></div>
                      )}
                    </motion.button>
                  </motion.div>

                  {/* Mounting Method */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <label className="block text-lg font-semibold text-stone-900 mb-4">
                      Mounting Method
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setCustomizationOptions({ ...customizationOptions, mountingMethod: 'wall' })}
                        className={`p-6 rounded-xl border-2 transition-all ${
                          customizationOptions.mountingMethod === 'wall'
                            ? 'border-stone-900 bg-stone-50'
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <div className="text-3xl mb-3">🖼️</div>
                        <div className="font-semibold text-stone-900 mb-1">Wall Mount</div>
                        <div className="text-sm text-stone-600">Hang on your wall</div>
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setCustomizationOptions({ ...customizationOptions, mountingMethod: 'stand' })}
                        className={`p-6 rounded-xl border-2 transition-all ${
                          customizationOptions.mountingMethod === 'stand'
                            ? 'border-stone-900 bg-stone-50'
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <div className="text-3xl mb-3">🪑</div>
                        <div className="font-semibold text-stone-900 mb-1">Stand Included</div>
                        <div className="text-sm text-stone-600">Display on desk or table</div>
                      </motion.button>
                    </div>
                  </motion.div>

                  {/* Size Selection */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <label className="block text-lg font-semibold text-stone-900 mb-4">
                      Board Size
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                      {(['small', 'medium', 'large'] as const).map((size) => (
                        <motion.button
                          key={size}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setCustomizationOptions({ ...customizationOptions, size })}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            customizationOptions.size === size
                              ? 'border-stone-900 bg-stone-50'
                              : 'border-stone-200 hover:border-stone-300'
                          }`}
                        >
                          <div className="font-semibold text-stone-900 capitalize mb-1">{size}</div>
                          <div className="text-xs text-stone-600">
                            {size === 'small' && '12" × 16"'}
                            {size === 'medium' && '16" × 24"'}
                            {size === 'large' && '24" × 36"'}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>

                  {/* Finish Selection */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <label className="block text-lg font-semibold text-stone-900 mb-4">
                      Surface Finish
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {(['glossy', 'matte'] as const).map((finish) => (
                        <motion.button
                          key={finish}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setCustomizationOptions({ ...customizationOptions, finish })}
                          className={`p-6 rounded-xl border-2 transition-all ${
                            customizationOptions.finish === finish
                              ? 'border-stone-900 bg-stone-50'
                              : 'border-stone-200 hover:border-stone-300'
                          }`}
                        >
                          <div className="font-semibold text-stone-900 capitalize mb-1">{finish}</div>
                          <div className="text-sm text-stone-600">
                            {finish === 'glossy' ? 'Shiny, reflective surface' : 'Soft, non-reflective surface'}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Order Summary Sidebar */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="lg:col-span-1 lg:sticky lg:top-24 lg:self-start lg:h-fit"
              >
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-stone-200">
                  <h3 className="text-xl font-bold text-stone-900 mb-6">Order Summary</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-stone-600">
                      <span>Template</span>
                      <span className="font-medium text-stone-900">
                        {templates.find(t => t.id === selectedTemplate)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>Arrangement</span>
                      <span className="font-medium text-stone-900 capitalize">
                        {customizationOptions.imageArrangement}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>Size</span>
                      <span className="font-medium text-stone-900 capitalize">
                        {customizationOptions.size}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>Finish</span>
                      <span className="font-medium text-stone-900 capitalize">
                        {customizationOptions.finish}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>Mounting</span>
                      <span className="font-medium text-stone-900 capitalize">
                        {customizationOptions.mountingMethod}
                      </span>
                    </div>
                    {customizationOptions.ledLights && (
                      <div className="flex justify-between text-stone-600">
                        <span>LED Lights</span>
                        <span className="font-medium text-stone-900">+$25</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-stone-200 pt-4 mb-6">
                    <div className="flex justify-between items-baseline">
                      <span className="text-lg font-semibold text-stone-900">Total</span>
                      <span className="text-3xl font-bold text-stone-900">${calculatePrice()}</span>
                    </div>
                    <div className="text-sm text-stone-500 mt-1">Free shipping included</div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddToCart}
                    className="w-full bg-stone-900 text-white py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 shadow-lg hover:bg-stone-800 transition-colors mb-4"
                  >
                    <ShoppingCart size={20} />
                    Add to Cart
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white text-stone-900 py-4 rounded-xl font-semibold text-lg border-2 border-stone-300 hover:border-stone-400 transition-colors"
                  >
                    Save for Later
                  </motion.button>

                  {/* Trust Badges */}
                  <div className="mt-6 pt-6 border-t border-stone-200 space-y-3">
                    <div className="flex items-center gap-3 text-sm text-stone-600">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>Premium quality materials</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-stone-600">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>30-day money-back guarantee</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-stone-600">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>Free worldwide shipping</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-stone-600">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>Secure checkout</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default DesignYourOwn

