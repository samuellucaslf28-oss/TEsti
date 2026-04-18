import { useRef } from 'react'
import './index.css'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import SocialProof from './components/SocialProof'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  const productsRef = useRef<HTMLElement>(null)

  return (
    <div style={{ backgroundColor: '#0A0A0A', minHeight: '100vh' }}>
      <Hero productsRef={productsRef} />
      <About />
      <Products ref={productsRef} />
      <SocialProof />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App
