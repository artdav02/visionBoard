import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingCart, User } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const { getTotalItems } = useCart()
  const { isAuthenticated, user } = useAuth()

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Products', path: '/products' },
    { name: 'Create', path: '/create' },
    { name: 'About Us', path: '/about' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' }
  ]

  // Always show background on login page to prevent layout shifts
  const isLoginPage = location.pathname === '/login'
  const shouldShowBackground = isScrolled || isLoginPage

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        shouldShowBackground
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-stone-200' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className={`text-2xl font-bold tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-stone-900' : 'text-stone-900'
            }`}>
              BOARDBASE<span className="text-stone-600">®</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`transition-all duration-200 font-medium rounded-lg px-4 py-2 ${
                  location.pathname === item.path
                    ? 'text-stone-900 bg-stone-100'
                    : isScrolled 
                    ? 'text-stone-700 hover:text-stone-900 hover:bg-stone-100' 
                    : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Cart and Login/Sign Up Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative p-2 text-stone-700 hover:text-stone-900 transition-colors rounded-lg hover:bg-stone-100"
            >
              <ShoppingCart size={24} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-stone-900 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {getTotalItems() > 9 ? '9+' : getTotalItems()}
                </span>
              )}
            </Link>
            {isAuthenticated && user ? (
              <Link
                to="/profile"
                className="relative p-2 text-stone-700 hover:text-stone-900 transition-colors rounded-lg hover:bg-stone-100"
                title={user.name}
              >
                <div className="w-10 h-10 bg-stone-900 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                  {getInitials(user.name)}
                </div>
              </Link>
            ) : (
              <Link
                to="/login"
                className="px-6 py-2 bg-stone-900 text-white rounded-lg font-medium hover:bg-stone-800 transition-all duration-200"
              >
                Login / Sign Up
              </Link>
            )}
          </div>

          {/* Mobile menu button and cart */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              to="/cart"
              className="relative p-2 text-stone-700 hover:text-stone-900 transition-colors rounded-lg hover:bg-stone-100"
            >
              <ShoppingCart size={24} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-stone-900 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {getTotalItems() > 9 ? '9+' : getTotalItems()}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-stone-700 hover:text-stone-900 transition-colors p-2 rounded-lg hover:bg-stone-100"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white rounded-lg mt-2 shadow-lg border border-stone-200">
            <div className="px-4 pt-4 pb-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block px-4 py-3 text-stone-700 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-all duration-200 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-3 space-y-2">
                <Link
                  to="/cart"
                  className="block w-full px-4 py-3 bg-stone-100 text-stone-900 rounded-lg font-medium text-center hover:bg-stone-200 transition-colors flex items-center justify-center gap-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <ShoppingCart size={20} />
                  Cart {getTotalItems() > 0 && `(${getTotalItems()})`}
                </Link>
                {isAuthenticated && user ? (
                  <Link
                    to="/profile"
                    className="block w-full px-4 py-3 bg-stone-900 text-white rounded-lg font-medium text-center hover:bg-stone-800 transition-colors flex items-center justify-center gap-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <User size={20} />
                    Profile
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    className="block w-full px-4 py-3 bg-stone-900 text-white rounded-lg font-medium text-center hover:bg-stone-800 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Login / Sign Up
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header