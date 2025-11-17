import React from 'react'
import Hero from '../components/Hero'
import TemplatesShowcase from '../components/TemplatesShowcase'
import CustomerReviews from '../components/CustomerReviews'
import Footer from '../components/Footer'

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <TemplatesShowcase />
      <CustomerReviews />
      <Footer />
    </>
  )
}

export default Home

