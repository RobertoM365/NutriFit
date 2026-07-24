import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Pricing from './pages/Pricing.jsx'
import Team from './pages/Team.jsx'
import Services from './pages/Services.jsx'
import Booking from './pages/Booking.jsx'

// Replica el comportamiento original: si la URL trae un #hash (p.ej. viniendo
// de otra página con href="index.html#contact"), hace scroll suave hasta esa sección.
function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        // pequeño delay para asegurar que la página ya se renderizó
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 0)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/team" element={<Team />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
      <Footer />
    </>
  )
}