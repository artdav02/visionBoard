import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Lightbulb, Target, Sparkles, Users, Zap, ArrowRight } from 'lucide-react'
import Footer from '../components/Footer'

const AboutUs: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Passion-Driven',
      description: 'We believe in the power of dreams and the importance of making them tangible. Every template is crafted with care and intention.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We constantly evolve our tools and templates to help you express your vision in new and meaningful ways.'
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Your success is our success. We design every feature with your goals and aspirations in mind.'
    },
    {
      icon: Sparkles,
      title: 'Beauty & Simplicity',
      description: 'We believe that powerful tools should be beautiful and intuitive. Less complexity, more clarity.'
    }
  ]

  const howWeDoIt = [
    {
      step: '01',
      title: 'Understand Your Needs',
      description: 'We listen to our community and understand what truly matters when visualizing goals and dreams.'
    },
    {
      step: '02',
      title: 'Design with Purpose',
      description: 'Every template is thoughtfully designed to be both beautiful and functional, serving your unique vision.'
    },
    {
      step: '03',
      title: 'Iterate & Improve',
      description: 'We continuously refine our tools based on feedback, ensuring they grow with your needs.'
    },
    {
      step: '04',
      title: 'Empower Your Journey',
      description: 'We provide the tools, you create the magic. Your vision, your way, your success.'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-stone-50 to-neutral-100">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-stone-900 tracking-tight">
              About <span className="text-stone-600">BOARDBASE</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-600 leading-relaxed max-w-3xl mx-auto">
              We're on a mission to help you visualize, organize, and achieve your dreams through beautiful, purposeful design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              What We Do
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              We create elegant, customizable templates that transform your aspirations into visual reality.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-4">
                <div className="p-4 bg-stone-100 rounded-xl">
                  <Target className="w-8 h-8 text-stone-700" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900">Vision Board Creation</h3>
              </div>
              <p className="text-lg text-stone-600 leading-relaxed">
                We provide premium templates for mood boards, motivation boards, and vision boards. 
                Each template is designed to help you organize your thoughts, visualize your goals, 
                and stay focused on what matters most.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-4">
                <div className="p-4 bg-stone-100 rounded-xl">
                  <Zap className="w-8 h-8 text-stone-700" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900">Empowerment Tools</h3>
              </div>
              <p className="text-lg text-stone-600 leading-relaxed">
                Beyond templates, we offer tools and features that help you track progress, 
                set intentions, and manifest your dreams. Our platform is built to support 
                your entire journey from vision to reality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-4">
                <div className="p-4 bg-stone-100 rounded-xl">
                  <Users className="w-8 h-8 text-stone-700" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900">Community Building</h3>
              </div>
              <p className="text-lg text-stone-600 leading-relaxed">
                We foster a community of dreamers, creators, and achievers. Share your vision, 
                get inspired by others, and celebrate milestones together. You're not alone on this journey.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-4">
                <div className="p-4 bg-stone-100 rounded-xl">
                  <Sparkles className="w-8 h-8 text-stone-700" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900">Beautiful Design</h3>
              </div>
              <p className="text-lg text-stone-600 leading-relaxed">
                Every template is crafted with attention to detail, ensuring your vision board 
                is not just functional, but beautiful. We believe aesthetics matter when it 
                comes to inspiration and motivation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Mindset Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-stone-50 to-neutral-100">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              Our Mindset
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              The principles that guide everything we do and every decision we make.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="p-4 bg-stone-100 rounded-xl w-fit mb-6">
                    <Icon className="w-8 h-8 text-stone-700" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How We Do It Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              How We Do It
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Our approach to creating tools that truly serve your vision.
            </p>
          </motion.div>

          <div className="space-y-12">
            {howWeDoIt.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-6xl font-bold text-stone-200">
                      {item.step}
                    </span>
                    <h3 className="text-3xl font-bold text-stone-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-lg text-stone-600 leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </div>
                <div className="flex-1">
                  <div className="h-64 lg:h-80 bg-gradient-to-br from-stone-100 to-stone-200 rounded-2xl flex items-center justify-center">
                    <div className="text-center space-y-4 p-8">
                      <div className="w-24 h-24 bg-stone-300 rounded-full mx-auto"></div>
                      <div className="space-y-2">
                        <div className="h-4 bg-stone-200 rounded w-48 mx-auto"></div>
                        <div className="h-4 bg-stone-200 rounded w-32 mx-auto"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-stone-900 to-stone-800">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Mission
            </h2>
            <p className="text-xl md:text-2xl text-stone-300 leading-relaxed">
              To empower individuals worldwide to visualize their dreams, organize their goals, 
              and transform their aspirations into reality through beautiful, intuitive design tools.
            </p>
            <p className="text-lg text-stone-400 leading-relaxed">
              We believe that when you can see your dreams clearly, you're more likely to achieve them. 
              That's why we've dedicated ourselves to creating the most beautiful, functional, and 
              inspiring vision board tools available.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 px-10 py-5 bg-white text-stone-900 text-lg font-semibold rounded-lg hover:bg-stone-100 transition-all duration-200 inline-flex items-center gap-2 shadow-xl"
            >
              Start Your Journey
              <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default AboutUs

