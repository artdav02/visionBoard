import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle, Mail, Send, MessageSquare } from 'lucide-react'
import Footer from '../components/Footer'

interface FAQItem {
  question: string
  answer: string
}

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    question: ''
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  // Ensure page scrolls to top on mount and trigger animations
  useEffect(() => {
    window.scrollTo(0, 0)
    // Small delay to ensure DOM is ready
    setTimeout(() => {
      setIsMounted(true)
    }, 100)
  }, [])

  const faqs: FAQItem[] = [
    {
      question: 'What is BOARDBASE and how does it work?',
      answer: 'BOARDBASE is a platform that provides beautiful, customizable templates for creating mood boards, motivation boards, and vision boards. Simply choose a template, customize it with your own images and content, and use it to visualize and achieve your goals. Our templates are designed to be both functional and aesthetically pleasing.'
    },
    {
      question: 'Do I need to create an account to use BOARDBASE?',
      answer: 'While you can browse our templates without an account, creating a free account allows you to save your boards, access them from any device, and unlock premium features. You can start with our free templates and upgrade to premium templates when you\'re ready.'
    },
    {
      question: 'What types of templates are available?',
      answer: 'We offer three main types of templates: Mood Boards for creative inspiration and style curation, Motivation Boards for goal tracking and daily motivation, and Vision Boards for manifesting your dreams and aspirations. Each category includes multiple design options to suit different preferences and needs.'
    },
    {
      question: 'Can I customize the templates?',
      answer: 'Absolutely! All our templates are fully customizable. You can add your own images, change colors, adjust layouts, add text, and personalize every element to match your vision. Our drag-and-drop interface makes customization easy and intuitive.'
    },
    {
      question: 'What file formats can I export my board in?',
      answer: 'You can export your completed boards in high-resolution formats including PNG and PDF. This makes it easy to print your boards, share them on social media, or use them as desktop wallpapers. Premium users also get access to vector formats for professional use.'
    },
    {
      question: 'Is there a mobile app available?',
      answer: 'Currently, BOARDBASE is optimized for web browsers and works great on mobile devices through your browser. We\'re actively working on native mobile apps for iOS and Android, which will be available soon. Stay tuned for updates!'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and Apple Pay. All transactions are secure and encrypted. You can purchase individual templates or subscribe to our premium plan for unlimited access.'
    },
    {
      question: 'Can I get a refund if I\'m not satisfied?',
      answer: 'Yes! We offer a 30-day money-back guarantee on all purchases. If you\'re not satisfied with your template or experience, simply contact our support team within 30 days of purchase, and we\'ll provide a full refund, no questions asked.'
    },
    {
      question: 'How do I share my vision board with others?',
      answer: 'You can share your boards in several ways: export and download to share via email or messaging apps, generate a shareable link (premium feature), or print your board. You can also share directly to social media platforms with our built-in sharing tools.'
    },
    {
      question: 'Do you offer customer support?',
      answer: 'Yes! We have a dedicated support team available via email at support@boardbase.com. We typically respond within 24 hours. Premium users also get priority support with faster response times. Additionally, we have comprehensive help documentation and video tutorials available.'
    },
    {
      question: 'Can I use BOARDBASE for commercial purposes?',
      answer: 'Yes, with our commercial license (included in premium plans), you can use BOARDBASE templates for commercial projects including client work, marketing materials, and business presentations. Please review our terms of service for specific usage guidelines.'
    },
    {
      question: 'How often do you add new templates?',
      answer: 'We regularly release new templates and features. Premium subscribers get early access to new templates and exclusive designs. We typically add 3-5 new templates per month, and we\'re always open to suggestions from our community for new template ideas.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData)
    setFormSubmitted(true)
    setFormData({ name: '', email: '', question: '' })
    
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
              <HelpCircle className="w-12 h-12 text-stone-700" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-stone-900 tracking-tight">
              Frequently Asked <span className="text-stone-600">Questions</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-600 leading-relaxed max-w-3xl mx-auto">
              Find answers to the most common questions about BOARDBASE. Can't find what you're looking for? 
              We're here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white border-2 border-stone-200 rounded-xl overflow-hidden hover:border-stone-300 transition-colors duration-200"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-stone-50 transition-colors duration-200"
                >
                  <span className="text-lg md:text-xl font-semibold text-stone-900 pr-8">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="w-6 h-6 text-stone-600" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-2">
                        <p className="text-stone-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-stone-50 to-neutral-100">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <div className="inline-block p-4 bg-stone-100 rounded-full mb-4">
                <MessageSquare className="w-8 h-8 text-stone-700" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
                Still Have Questions?
              </h2>
              <p className="text-lg text-stone-600">
                Can't find the answer you're looking for? Send us a message and we'll get back to you as soon as possible.
              </p>
            </div>

            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center"
              >
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-green-900">Message Sent!</h3>
                </div>
                <p className="text-green-700">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-stone-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-stone-700 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="question" className="block text-sm font-semibold text-stone-700 mb-2">
                    Your Question
                  </label>
                  <textarea
                    id="question"
                    name="question"
                    value={formData.question}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 resize-none text-stone-900"
                    placeholder="Tell us what you'd like to know..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-stone-900 text-white text-lg font-semibold rounded-lg hover:bg-stone-800 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
                >
                  Send Message
                  <Send size={20} />
                </motion.button>
              </form>
            )}

            <div className="mt-8 pt-8 border-t border-stone-200">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-stone-600">
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  <span>support@boardbase.com</span>
                </div>
                <span className="hidden sm:inline text-stone-300">•</span>
                <span>Response within 24 hours</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default FAQ

