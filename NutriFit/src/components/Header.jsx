import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  { label: 'Home', to: '/#home', sectionId: 'home' },
  { label: 'About', to: '/#about', sectionId: 'about' },
  { label: 'Team', to: '/team' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/#contact', sectionId: 'contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()
  const isHome = location.pathname === '/'
  const observerRef = useRef(null)

  // Resalta el enlace activo según la sección visible (solo en Home, igual que el script original)
  useEffect(() => {
    if (!isHome) return

    const sections = document.querySelectorAll('section[id]')
    if (!sections.length) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )

    sections.forEach((sec) => observerRef.current.observe(sec))
    return () => observerRef.current && observerRef.current.disconnect()
  }, [isHome])

  const closeMenu = () => setMenuOpen(false)

  const isActive = (item) => {
    if (item.sectionId) return isHome && activeSection === item.sectionId
    return location.pathname === item.to
  }

  return (
    <header>
      <nav className="nav">
        <div className="logo">PhysioCare Precision</div>
        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <Link
                to={item.to}
                className={isActive(item) ? 'active' : ''}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/booking" className="btn btn-primary">
          Book Now
        </Link>
        <button
          className="menu-toggle"
          aria-label="Abrir menú"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span><span></span><span></span>
        </button>
      </nav>
    </header>
  )
}