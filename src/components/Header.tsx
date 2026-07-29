import React, { useState, useEffect } from 'react'
import { Scale, Menu, X } from 'lucide-react'

const navLinks = ['Capabilities', 'How It Works', 'Demo', 'FAQ']

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    setOpen(false)
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0b1120]/90 backdrop-blur-lg shadow-lg shadow-black/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-2.5 focus-ring rounded-lg px-1">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <Scale className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-semibold text-lg tracking-tight">LegitIQ</span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.toLowerCase().replace(/\s+/g, '-')
              return (
                <button
                  key={link}
                  onClick={() => scrollTo(id)}
                  className="px-3.5 py-2 text-sm text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors focus-ring"
                >
                  {link}
                </button>
              )
            })}
            <button
              onClick={() => scrollTo('demo')}
              className="ml-4 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors focus-ring"
            >
              Try Demo
            </button>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors focus-ring"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#0b1120]/95 backdrop-blur-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => {
              const id = link.toLowerCase().replace(/\s+/g, '-')
              return (
                <button
                  key={link}
                  onClick={() => scrollTo(id)}
                  className="block w-full text-left px-3 py-2.5 text-sm text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors focus-ring"
                >
                  {link}
                </button>
              )
            })}
            <button
              onClick={() => scrollTo('demo')}
              className="w-full mt-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors focus-ring"
            >
              Try Demo
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
