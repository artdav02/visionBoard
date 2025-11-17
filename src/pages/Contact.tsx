import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle } from 'lucide-react'
import Footer from '../components/Footer'

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      content: 'hello@boardbase.com',
      description: 'Send us an email anytime',
      link: 'mailto:hello@boardbase.com'
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '+1 (555) 123-4567',
      description: 'Mon-Fri from 9am to 6pm',
      link: 'tel:+15551234567'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      content: 'San Francisco, CA',
      description: 'Come say hello at our office',
      link: '#'
    },
    {
      icon: Clock,
      title: 'Response Time',
      content: 'Within 24 hours',
      description: 'We typically respond quickly',
      link: '#'
    }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData)
    
    setFormSubmitted(true)
    setIsSubmitting(false)
    setFormData({ name: '', email: '', subject: '', message: '' })
    
    // Reset success message after 5 seconds
    setTimeout(() => {
      setFormSubmitted(false)
    }, 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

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
            <div className="inline-block p-4 bg-stone-100 rounded-full mb-4">
              <MessageSquare className="w-12 h-12 text-stone-700" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-stone-900 tracking-tight">
              Get in <span className="text-stone-600">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-600 leading-relaxed max-w-3xl mx-auto">
              Have a question, suggestion, or just want to say hello? We'd love to hear from you. 
              Reach out and we'll get back to you as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.a
                  key={index}
                  href={info.link}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white border-2 border-stone-200 rounded-xl p-6 hover:border-stone-400 hover:shadow-lg transition-all duration-300 text-center group"
                >
                  <div className="inline-block p-3 bg-stone-100 rounded-lg mb-4 group-hover:bg-stone-200 transition-colors">
                    <Icon className="w-6 h-6 text-stone-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-stone-900 mb-2">
                    {info.title}
                  </h3>
                  <p className="text-stone-700 font-medium mb-1">
                    {info.content}
                  </p>
                  <p className="text-sm text-stone-500">
                    {info.description}
                  </p>
                </motion.a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-10"
            >
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
                  Send us a Message
                </h2>
                <p className="text-stone-600 leading-relaxed">
                  Fill out the form below and we'll get back to you within 24 hours. 
                  We're here to help with any questions or feedback you might have.
                </p>
              </div>

              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border-2 border-green-200 rounded-xl p-8 text-center"
                >
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-green-900 mb-2">Message Sent Successfully!</h3>
                  <p className="text-green-700">
                    Thank you for reaching out. We've received your message and will get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-stone-700 mb-2">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900 placeholder-stone-400"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-stone-700 mb-2">
                      Your Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900 placeholder-stone-400"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-stone-700 mb-2">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900 placeholder-stone-400"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-stone-700 mb-2">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 resize-none text-stone-900 placeholder-stone-400"
                      placeholder="Tell us what's on your mind..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    className={`w-full px-8 py-4 bg-stone-900 text-white text-lg font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${
                      isSubmitting 
                        ? 'opacity-70 cursor-not-allowed' 
                        : 'hover:bg-stone-800'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={20} />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Right Side - Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="bg-gradient-to-br from-stone-50 to-neutral-100 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-stone-900 mb-6">
                  Why Contact Us?
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-stone-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-stone-900 mb-1">Product Questions</h4>
                      <p className="text-stone-600 text-sm">
                        Need help choosing the right template or understanding features?
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-stone-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-stone-900 mb-1">Technical Support</h4>
                      <p className="text-stone-600 text-sm">
                        Experiencing issues? Our support team is ready to help.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-stone-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-stone-900 mb-1">Feedback & Suggestions</h4>
                      <p className="text-stone-600 text-sm">
                        We love hearing from our community. Share your ideas with us!
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-stone-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-stone-900 mb-1">Partnerships</h4>
                      <p className="text-stone-600 text-sm">
                        Interested in collaborating? Let's discuss opportunities.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-stone-900 text-white rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4">
                  Office Hours
                </h3>
                <div className="space-y-3 text-stone-300">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-semibold text-white">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-semibold text-white">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-semibold text-white">Closed</span>
                  </div>
                  <div className="pt-4 mt-4 border-t border-stone-700">
                    <p className="text-sm text-stone-400">
                      All times are in Pacific Standard Time (PST)
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-stone-200 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-stone-900 mb-4">
                  Quick Links
                </h3>
                <div className="space-y-3">
                  <a href="/faq" className="block text-stone-600 hover:text-stone-900 transition-colors">
                    → Frequently Asked Questions
                  </a>
                  <a href="/products" className="block text-stone-600 hover:text-stone-900 transition-colors">
                    → Browse Templates
                  </a>
                  <a href="/about" className="block text-stone-600 hover:text-stone-900 transition-colors">
                    → Learn More About Us
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Contact

