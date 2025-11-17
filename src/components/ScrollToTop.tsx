import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    // Scroll immediately first, then smooth scroll
    window.scrollTo(0, 0)
    // Small delay for smooth scroll effect
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      })
    }, 10)
  }, [pathname])

  return null
}

export default ScrollToTop

