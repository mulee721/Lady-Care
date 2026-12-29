import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)
  const navigate = useNavigate()
  const location = useLocation()

  const handleHomeClick = () => {
    // Always scroll to top when going home
    window.scrollTo({ top: 0, behavior: 'smooth' })
    // Navigate to home if not already there
    if (location.pathname !== '/') {
      navigate('/')
    }
    // Close mobile menu
    setIsOpen(false)
  }

  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    
    // If we're on home page, just scroll to about
    if (location.pathname === '/') {
      const element = document.getElementById('about')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      // If we're on another page, navigate to home first, then scroll
      navigate('/')
      // Scroll after navigation completes
      setTimeout(() => {
        const element = document.getElementById('about')
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }
    // Close mobile menu
    setIsOpen(false)
  }

  return (
    <nav className="bg-white border-b border-border-light sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition">
            <div>
              <h1 className="text-xl font-bold text-primary-dark">LadyCare</h1>
              <span className="text-xs text-text-muted uppercase tracking-wider">Skin & Body Clinic</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <button 
              onClick={handleHomeClick}
              onMouseEnter={() => setHoveredLink('home')}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative px-4 py-2 text-text-dark hover:text-primary transition-colors duration-200 group bg-transparent border-none cursor-pointer"
            >
              Home
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
            </button>
            
            <button 
              onClick={(e) => {
                e.preventDefault()
                if (location.pathname === '/') {
                  const element = document.getElementById('doctors')
                  if (element) {
                    const headerOffset = 80
                    const elementPosition = element.getBoundingClientRect().top
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                  }
                } else {
                  navigate('/')
                  setTimeout(() => {
                    const element = document.getElementById('doctors')
                    if (element) {
                      const headerOffset = 80
                      const elementPosition = element.getBoundingClientRect().top
                      const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                    }
                  }, 100)
                }
                setIsOpen(false)
              }}
              onMouseEnter={() => setHoveredLink('doctors')}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative px-4 py-2 text-text-dark hover:text-primary transition-colors duration-200 group bg-transparent border-none cursor-pointer"
            >
              Services
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
            </button>
            
            <button 
              onClick={(e) => {
                e.preventDefault()
                if (location.pathname === '/') {
                  const element = document.getElementById('services')
                  if (element) {
                    const headerOffset = 80
                    const elementPosition = element.getBoundingClientRect().top
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                  }
                } else {
                  navigate('/')
                  setTimeout(() => {
                    const element = document.getElementById('services')
                    if (element) {
                      const headerOffset = 80
                      const elementPosition = element.getBoundingClientRect().top
                      const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                    }
                  }, 100)
                }
                setIsOpen(false)
              }}
              onMouseEnter={() => setHoveredLink('services')}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative px-4 py-2 text-text-dark hover:text-primary transition-colors duration-200 group bg-transparent border-none cursor-pointer"
            >
              Our Doctors
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
            </button>
            
            <a 
              href="#about"
              onClick={handleAboutClick}
              onMouseEnter={() => setHoveredLink('about')}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative px-4 py-2 text-text-dark hover:text-primary transition-colors duration-200 group cursor-pointer"
            >
              About Us
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
            </a>
          </div>

          {/* Login Button */}
          <div className="hidden md:block">
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-bg-light rounded-lg transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-border-light">
            <button onClick={handleHomeClick} className="block w-full text-left px-4 py-3 text-text-dark hover:text-primary hover:bg-bg-light rounded-lg transition bg-transparent border-none cursor-pointer">Home</button>
            <button 
              onClick={(e) => {
                e.preventDefault()
                if (location.pathname === '/') {
                  const element = document.getElementById('doctors')
                  if (element) {
                    const headerOffset = 80
                    const elementPosition = element.getBoundingClientRect().top
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                  }
                } else {
                  navigate('/')
                  setTimeout(() => {
                    const element = document.getElementById('doctors')
                    if (element) {
                      const headerOffset = 80
                      const elementPosition = element.getBoundingClientRect().top
                      const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                    }
                  }, 100)
                }
                setIsOpen(false)
              }}
              className="block w-full text-left px-4 py-3 text-text-dark hover:text-primary hover:bg-bg-light rounded-lg transition bg-transparent border-none cursor-pointer"
            >
              Our Doctors
            </button>
            <button 
              onClick={(e) => {
                e.preventDefault()
                if (location.pathname === '/') {
                  const element = document.getElementById('services')
                  if (element) {
                    const headerOffset = 80
                    const elementPosition = element.getBoundingClientRect().top
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                  }
                } else {
                  navigate('/')
                  setTimeout(() => {
                    const element = document.getElementById('services')
                    if (element) {
                      const headerOffset = 80
                      const elementPosition = element.getBoundingClientRect().top
                      const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                    }
                  }, 100)
                }
                setIsOpen(false)
              }}
              className="block w-full text-left px-4 py-3 text-text-dark hover:text-primary hover:bg-bg-light rounded-lg transition bg-transparent border-none cursor-pointer"
            >
              Services
            </button>
            <a href="#about" onClick={handleAboutClick} className="block px-4 py-3 text-text-dark hover:text-primary hover:bg-bg-light rounded-lg transition cursor-pointer">About Us</a>
            <Link to="/login" onClick={() => setIsOpen(false)} className="block btn btn-primary text-center">Login</Link>
          </div>
        )}
      </div>
    </nav>
  )
}
