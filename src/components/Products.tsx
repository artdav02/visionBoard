import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles, Target, Palette, Check, Star } from 'lucide-react'

const Products: React.FC = () => {
  const navigate = useNavigate()
  const getColorClasses = (accentColor: string) => {
    const colors: Record<string, {
      bg: string
      text: string
      button: string
      buttonHover: string
      shadow: string
      iconBg: string
      iconText: string
    }> = {
      purple: {
        bg: 'bg-purple-100',
        text: 'text-purple-600',
        button: 'bg-purple-600',
        buttonHover: 'hover:bg-purple-700',
        shadow: 'shadow-purple-200',
        iconBg: 'bg-purple-100',
        iconText: 'text-purple-600'
      },
      blue: {
        bg: 'bg-blue-100',
        text: 'text-blue-600',
        button: 'bg-blue-600',
        buttonHover: 'hover:bg-blue-700',
        shadow: 'shadow-blue-200',
        iconBg: 'bg-blue-100',
        iconText: 'text-blue-600'
      },
      amber: {
        bg: 'bg-amber-100',
        text: 'text-amber-600',
        button: 'bg-amber-600',
        buttonHover: 'hover:bg-amber-700',
        shadow: 'shadow-amber-200',
        iconBg: 'bg-amber-100',
        iconText: 'text-amber-600'
      }
    }
    return colors[accentColor] || colors.purple
  }

  const templates = [
    {
      id: 1,
      name: 'Mood Boards',
      tagline: 'Capture Your Aesthetic Vision',
      description: 'Transform your creative ideas into stunning visual collections. Perfect for designers, artists, and anyone who wants to curate their style and inspiration.',
      features: [
        'Unlimited image uploads',
        'Custom color palettes',
        'Drag & drop organization',
        'High-resolution exports',
        'Social media ready'
      ],
      price: '$29',
      originalPrice: '$49',
      imagePosition: 'right',
      gradient: 'from-purple-50 to-pink-50',
      accentColor: 'purple',
      icon: Palette
    },
    {
      id: 2,
      name: 'Motivation Boards',
      tagline: 'Fuel Your Ambitions',
      description: 'Build a powerful collection of goals, quotes, and aspirations that keep you focused and driven. Your personal command center for success.',
      features: [
        'Goal tracking system',
        'Progress visualization',
        'Daily reminders',
        'Achievement milestones',
        'Printable formats'
      ],
      price: '$34',
      originalPrice: '$59',
      imagePosition: 'left',
      gradient: 'from-blue-50 to-cyan-50',
      accentColor: 'blue',
      icon: Target
    },
    {
      id: 3,
      name: 'Vision Boards',
      tagline: 'Manifest Your Dreams',
      description: 'Create beautiful vision boards that help you visualize and attract your desired future. Combine images, affirmations, and intentions in one powerful space.',
      features: [
        'Intention setting tools',
        'Affirmation library',
        'Dream timeline',
        'Manifestation tracker',
        'Premium templates'
      ],
      price: '$39',
      originalPrice: '$69',
      imagePosition: 'right',
      gradient: 'from-amber-50 to-orange-50',
      accentColor: 'amber',
      icon: Sparkles
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-stone-50 to-neutral-100">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-stone-900 tracking-tight mb-6">
              Choose Your <span className="text-stone-600">Template</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Premium templates designed to help you visualize, organize, and achieve your goals
            </p>
          </motion.div>
        </div>
      </section>

      {/* Templates Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-32">
          {templates.map((template, index) => {
            const Icon = template.icon
            const isEven = index % 2 === 0
            const colors = getColorClasses(template.accentColor)
            
            return (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  !isEven ? 'lg:grid-flow-dense' : ''
                }`}
              >
                {/* Text Content */}
                <div className={`space-y-8 ${!isEven ? 'lg:col-start-2' : ''}`}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl ${colors.iconBg}`}>
                        <Icon className={`w-6 h-6 ${colors.iconText}`} />
                      </div>
                      <span className={`text-sm font-semibold ${colors.text} uppercase tracking-wider`}>
                        {template.tagline}
                      </span>
                    </div>
                    
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 leading-tight">
                      {template.name}
                    </h2>
                    
                    <p className="text-lg md:text-xl text-stone-600 leading-relaxed">
                      {template.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3">
                    {template.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 * idx }}
                        className="flex items-center gap-3"
                      >
                        <div className={`p-1.5 rounded-full ${colors.iconBg}`}>
                          <Check className={`w-4 h-4 ${colors.iconText}`} />
                        </div>
                        <span className="text-stone-700 font-medium">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Pricing & CTA */}
                  <div className="pt-4 space-y-6">
                    <div className="flex items-baseline gap-4 flex-wrap">
                      <span className="text-5xl md:text-6xl font-bold text-stone-900">
                        {template.price}
                      </span>
                      <span className="text-xl text-stone-400 line-through">
                        {template.originalPrice}
                      </span>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                        Save {parseInt(template.originalPrice.slice(1)) - parseInt(template.price.slice(1))}$
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/design-your-own')}
                        className={`px-8 py-4 ${colors.button} text-white text-lg font-semibold rounded-lg ${colors.buttonHover} transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${colors.shadow}`}
                      >
                        Design Your {template.name}
                        <ArrowRight size={20} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-8 py-4 bg-white text-stone-900 text-lg font-semibold rounded-lg border-2 border-stone-300 hover:border-stone-400 transition-all duration-200"
                      >
                        View Preview
                      </motion.button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex items-center gap-6 pt-4 flex-wrap">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                        ))}
                        <span className="ml-2 text-stone-600 font-medium">4.9</span>
                      </div>
                      <span className="text-stone-500">•</span>
                      <span className="text-stone-600">2,500+ happy customers</span>
                    </div>
                  </div>
                </div>

                {/* Image/Visual Content */}
                <div className={`${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className={`relative h-96 lg:h-[500px] rounded-2xl bg-gradient-to-br ${template.gradient} p-8 shadow-2xl overflow-hidden`}
                  >
                    {/* Decorative Elements */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-10 left-10 w-32 h-32 bg-stone-400 rounded-full blur-3xl"></div>
                      <div className="absolute bottom-10 right-10 w-40 h-40 bg-stone-300 rounded-full blur-3xl"></div>
                    </div>
                    
                    {/* Placeholder for template preview */}
                    <div className="relative h-full flex items-center justify-center">
                      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-xl max-w-md w-full">
                        <div className="space-y-4">
                          <div className="h-4 bg-stone-200 rounded w-3/4"></div>
                          <div className="h-4 bg-stone-200 rounded w-1/2"></div>
                          <div className="grid grid-cols-3 gap-3 pt-4">
                            {[...Array(6)].map((_, i) => (
                              <div key={i} className={`aspect-square rounded-lg bg-gradient-to-br ${template.gradient} border-2 border-white shadow-md`}></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Floating badge */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg"
                    >
                      <span className="text-sm font-semibold text-stone-900">Most Popular</span>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-stone-900 to-stone-800">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ready to Create Your Vision?
            </h2>
            <p className="text-xl text-stone-300">
              Join thousands of creators who are already building their dreams with BOARDBASE®
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-white text-stone-900 text-lg font-semibold rounded-lg hover:bg-stone-100 transition-all duration-200 inline-flex items-center gap-2 shadow-xl"
            >
              Start Creating Now
              <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Products
