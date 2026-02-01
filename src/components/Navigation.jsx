import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Navigation.css'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} sticky top-0 z-50 transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="logo-text text-xl md:text-2xl font-bold">
            <span className="text-cyan-400">Khan</span>
            <span className="text-white">Tech</span>
            <span className="text-pink-500">.dev</span>
          </Link>

          {/* Hamburger Menu */}
          <button
            className="md:hidden flex flex-col gap-1.5"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className={`w-6 h-0.5 bg-cyan-400 transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-cyan-400 transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-cyan-400 transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link to="/" className="nav-link text-white hover:text-cyan-400 transition-colors duration-300">
              Home
            </Link>
            <Link to="/blog" className="nav-link text-white hover:text-cyan-400 transition-colors duration-300">
              Blog
            </Link>
            <Link to="/about" className="nav-link text-white hover:text-cyan-400 transition-colors duration-300">
              About Me
            </Link>
            <a href="mailto:amann.khann172@gmail.com" className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-pink-500 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300">
              Contact
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3 bg-gray-900/95 backdrop-blur-sm p-4 rounded-lg">
            <Link to="/" className="text-white hover:text-cyan-400 transition-colors py-2" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link to="/blog" className="text-white hover:text-cyan-400 transition-colors py-2" onClick={() => setIsOpen(false)}>
              Blog
            </Link>
            <Link to="/about" className="text-white hover:text-cyan-400 transition-colors py-2" onClick={() => setIsOpen(false)}>
              About Me
            </Link>
            <a href="mailto:amann.khann172@gmail.com" className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-pink-500 text-white rounded-lg text-center hover:shadow-lg transition-all duration-300">
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
