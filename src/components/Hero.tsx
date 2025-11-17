import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-stone-50 to-neutral-100 pt-20 md:pt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 md:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Main Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block bg-stone-200 text-stone-700 px-4 py-2 rounded-full text-sm font-medium"
              >
                New Templates Available
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-stone-900 tracking-tight leading-tight"
              >
                BOARDBASE<span className="text-stone-600">®</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-xl md:text-2xl text-stone-600 leading-relaxed max-w-lg"
              >
                Build your dreams, shape your mind, and visualize your goals with elegant, minimalist templates.
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="px-8 py-4 bg-stone-900 text-white text-lg font-semibold rounded-lg hover:bg-stone-800 transition-all duration-200 flex items-center justify-center gap-2">
                Start Creating
                <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 bg-white text-stone-900 text-lg font-semibold rounded-lg border-2 border-stone-300 hover:border-stone-400 transition-all duration-200 flex items-center justify-center gap-2">
                <Play size={20} />
                View Demo
              </button>
            </motion.div>
          </div>

          {/* Right Side - Particles */}
          <div className="relative h-96 lg:h-[500px]">
            {/* Floating Particles */}
            <div className="absolute inset-0">
              {/* Large circles */}
              <div className="absolute top-10 right-20 w-20 h-20 bg-stone-300 rounded-full opacity-60 animate-float"></div>
              <div className="absolute top-32 right-8 w-12 h-12 bg-stone-400 rounded-full opacity-40 animate-float" style={{animationDelay: '2s'}}></div>
              <div className="absolute bottom-20 right-32 w-16 h-16 bg-stone-200 rounded-full opacity-50 animate-float" style={{animationDelay: '4s'}}></div>
              
              {/* Medium circles */}
              <div className="absolute top-20 left-8 w-8 h-8 bg-stone-400 rounded-full opacity-30 animate-float" style={{animationDelay: '1s'}}></div>
              <div className="absolute bottom-32 left-16 w-6 h-6 bg-stone-300 rounded-full opacity-40 animate-float" style={{animationDelay: '3s'}}></div>
              <div className="absolute top-1/2 right-12 w-10 h-10 bg-stone-200 rounded-full opacity-35 animate-float" style={{animationDelay: '5s'}}></div>
              
              {/* Small dots */}
              <div className="absolute top-16 left-1/4 w-3 h-3 bg-stone-500 rounded-full opacity-50 animate-float" style={{animationDelay: '0.5s'}}></div>
              <div className="absolute bottom-16 right-1/4 w-2 h-2 bg-stone-400 rounded-full opacity-60 animate-float" style={{animationDelay: '2.5s'}}></div>
              <div className="absolute top-1/3 left-1/3 w-4 h-4 bg-stone-300 rounded-full opacity-45 animate-float" style={{animationDelay: '4.5s'}}></div>
              
              {/* Geometric shapes */}
              <div className="absolute top-24 right-1/3 w-6 h-6 bg-stone-400 transform rotate-45 opacity-30 animate-float" style={{animationDelay: '1.5s'}}></div>
              <div className="absolute bottom-24 left-1/4 w-5 h-5 bg-stone-300 transform rotate-12 opacity-40 animate-float" style={{animationDelay: '3.5s'}}></div>
            </div>
            
            {/* Subtle grid pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="w-full h-full" style={{
                backgroundImage: `
                  linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px'
              }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero