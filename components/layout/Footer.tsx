'use client'

import { ArrowUp, MapPin, Phone, Mail, Linkedin, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="font-display font-bold text-xl">Spontex</span>
            </div>
            <p className="text-neutral-400 mb-6">
              Premium cellulose sponge manufacturer since 1932. Serving global B2B markets with European quality and reliability.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-neutral-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-neutral-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                <X className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Products</h4>
            <ul className="space-y-3">
              <li><Link href="#products" className="text-neutral-400 hover:text-white transition-colors">Household Sponges</Link></li>
              <li><Link href="#products" className="text-neutral-400 hover:text-white transition-colors">Kitchen Cleaning</Link></li>
              <li><Link href="#products" className="text-neutral-400 hover:text-white transition-colors">Industrial Grade</Link></li>
              <li><Link href="#products" className="text-neutral-400 hover:text-white transition-colors">Personal Care</Link></li>
              <li><Link href="#products" className="text-neutral-400 hover:text-white transition-colors">Eco-Friendly Line</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              <li><Link href="#about" className="text-neutral-400 hover:text-white transition-colors">About Spontex</Link></li>
              <li><Link href="#factories" className="text-neutral-400 hover:text-white transition-colors">Our Factories</Link></li>
              <li><Link href="#certifications" className="text-neutral-400 hover:text-white transition-colors">Certifications</Link></li>
              <li><Link href="#" className="text-neutral-400 hover:text-white transition-colors">Sustainability</Link></li>
              <li><Link href="#" className="text-neutral-400 hover:text-white transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-400">
                  1 Rue de la Paix<br />
                  60000 Beauvais, France
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <span className="text-neutral-400">+33 3 44 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <span className="text-neutral-400">b2b@spontex.eu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm">
            © 2026 Spontex. All rights reserved. Premium Cellulose Sponge Manufacturer.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-neutral-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-neutral-500 hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-neutral-500 hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className={`fixed bottom-20 right-4 w-12 h-12 bg-primary-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 z-40 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      <a 
        href="https://deerflow.tech" 
        target="_blank" 
        rel="noopener noreferrer"
        className="deerflow-badge"
      >
        ✦ Deerflow
      </a>
    </footer>
  )
}

export default Footer
