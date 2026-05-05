'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Globe, Mail } from 'lucide-react'
import Link from 'next/link'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Products', href: '#products' },
    { name: 'Factories', href: '#factories' },
    { name: 'About', href: '#about' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'
    }`}>
      <div className="container">
        <div className="flex items-center justify-between h-20">
          <Link href="#home" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className={`font-display font-bold text-xl transition-colors ${
              isScrolled ? 'text-neutral-900' : 'text-white'
            }`}>
              Spontex
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors hover:text-primary-600 ${
                  isScrolled ? 'text-neutral-700' : 'text-white/90'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <button className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              isScrolled 
                ? 'text-neutral-700 hover:text-primary-600 hover:bg-primary-50' 
                : 'text-white/90 hover:text-white hover:bg-white/10'
            }`}>
              <Globe className="w-4 h-4" />
              EN
            </button>
            <Link href="#contact" className="btn-primary">
              <Mail className="w-4 h-4" />
              Request Quote
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-neutral-700 hover:bg-neutral-100' : 'text-white hover:bg-white/10'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-t border-neutral-100 shadow-lg">
          <div className="container py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-neutral-700 font-medium hover:text-primary-600"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-neutral-100">
              <Link href="#contact" onClick={() => setIsOpen(false)} className="btn-primary w-full">
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
