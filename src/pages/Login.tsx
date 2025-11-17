import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, Sparkles } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import toast from 'react-hot-toast'

const Login: React.FC = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { login, signup, isAuthenticated } = useAuth()
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  // Redirect if already authenticated
  if (isAuthenticated) {
    const redirect = searchParams.get('redirect')
    navigate(redirect || '/profile')
    return null
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (isLogin) {
        // Login
        if (!formData.email || !formData.password) {
          toast.error('Please fill in all fields')
          setIsLoading(false)
          return
        }
        const success = await login(formData.email, formData.password)
        if (success) {
          toast.success('Logged in successfully!')
          const redirect = searchParams.get('redirect')
          navigate(redirect || '/profile')
        } else {
          toast.error('Invalid email or password')
        }
      } else {
        // Signup
        if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
          toast.error('Please fill in all fields')
          setIsLoading(false)
          return
        }
        if (formData.password !== formData.confirmPassword) {
          toast.error('Passwords do not match')
          setIsLoading(false)
          return
        }
        if (formData.password.length < 4) {
          toast.error('Password must be at least 4 characters')
          setIsLoading(false)
          return
        }
        const success = await signup(formData.name, formData.email, formData.password)
        if (success) {
          toast.success('Account created successfully!')
          navigate('/profile')
        } else {
          toast.error('Email already exists')
        }
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-neutral-50 to-stone-100 pt-16 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-md w-full">
        {/* Logo/Header - Fixed height to prevent jumping */}
        <div className="text-center mb-8 h-[120px] flex flex-col justify-center">
          <Link to="/" className="inline-block mb-4">
            <h1 className="text-3xl font-bold text-stone-900">
              BOARDBASE<span className="text-stone-600">®</span>
            </h1>
          </Link>
          <div className="h-6 flex items-center justify-center relative">
            <AnimatePresence mode="wait">
              <motion.p
                key={isLogin ? 'welcome' : 'create'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="text-stone-600"
              >
                {isLogin ? 'Welcome back!' : 'Create your account'}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Main Card - Fixed min-height to prevent layout shift */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl p-8 border border-stone-200 min-h-[600px]"
        >
          {/* Toggle Buttons */}
          <div className="flex gap-2 mb-8 p-1 bg-stone-100 rounded-lg">
            <button
              onClick={() => {
                setIsLogin(true)
                setFormData({ name: '', email: '', password: '', confirmPassword: '' })
              }}
              className={`flex-1 py-2 px-4 rounded-md font-semibold transition-all duration-200 ${
                isLogin
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsLogin(false)
                setFormData({ name: '', email: '', password: '', confirmPassword: '' })
              }}
              className={`flex-1 py-2 px-4 rounded-md font-semibold transition-all duration-200 ${
                !isLogin
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? 'login' : 'signup'}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <label htmlFor="name" className="block text-sm font-semibold text-stone-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required={!isLogin}
                      className="w-full pl-10 pr-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900"
                      placeholder="John Doe"
                    />
                  </div>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: isLogin ? 0.1 : 0.2 }}
              >
                <label htmlFor="email" className="block text-sm font-semibold text-stone-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900"
                    placeholder="john@example.com"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: isLogin ? 0.2 : 0.3 }}
              >
                <label htmlFor="password" className="block text-sm font-semibold text-stone-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-12 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </motion.div>

              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <label htmlFor="confirmPassword" className="block text-sm font-semibold text-stone-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required={!isLogin}
                      className="w-full pl-10 pr-12 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </motion.div>
              )}

              {isLogin && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center justify-between text-sm"
                >
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-stone-900 border-stone-300 rounded focus:ring-stone-400"
                    />
                    <span className="text-stone-600">Remember me</span>
                  </label>
                  <a href="#" className="text-stone-900 font-medium hover:text-stone-700 transition-colors">
                    Forgot password?
                  </a>
                </motion.div>
              )}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isLoading}
                className="w-full bg-stone-900 text-white py-3 rounded-lg font-semibold hover:bg-stone-800 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
                {!isLoading && <ArrowRight size={18} />}
              </motion.button>
            </motion.form>
          </AnimatePresence>

          {/* Divider */}
          <div className="mt-8 pt-8 border-t border-stone-200">
            <div className="text-center">
              <p className="text-sm text-stone-600 mb-4">Or continue with</p>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 border-2 border-stone-200 rounded-lg font-medium text-stone-700 hover:border-stone-300 hover:bg-stone-50 transition-all duration-200"
                >
                  Google
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 border-2 border-stone-200 rounded-lg font-medium text-stone-700 hover:border-stone-300 hover:bg-stone-50 transition-all duration-200"
                >
                  Apple
                </motion.button>
              </div>
            </div>
          </div>

          {/* Terms */}
          {!isLogin && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-xs text-center text-stone-500"
            >
              By signing up, you agree to our{' '}
              <a href="#" className="text-stone-900 font-medium hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-stone-900 font-medium hover:underline">
                Privacy Policy
              </a>
            </motion.p>
          )}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center"
        >
          <p className="text-stone-600">
            {isLogin ? (
              <>
                Don't have an account?{' '}
                <button
                  onClick={() => setIsLogin(false)}
                  className="text-stone-900 font-semibold hover:underline"
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  onClick={() => setIsLogin(true)}
                  className="text-stone-900 font-semibold hover:underline"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default Login

