import React, { useState, useEffect } from 'react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg shadow-navy-900/10">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-600 to-teal-500 flex items-center justify-center shadow-lg">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8 2 5 5.5 5 8c0 1.5.4 2.8 1 3.9L7 20c.3 1.1 1.3 2 2.5 2h5c1.2 0 2.2-.9 2.5-2l1-8.1c.6-1.1 1-2.4 1-3.9 0-2.5-3-6-7-6z"/>
            </svg>
          </div>
          <div>
            <span className="font-display font-bold text-lg leading-none block text-navy-900">Smile Craft Dental Clinic</span>
            <span className="text-xs font-body tracking-widest uppercase text-teal-500">Alexandria • Est. 2025</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map(link => (
            <a key={link.href} href={link.href}
              className="text-sm font-medium text-navy-700 transition-colors hover:text-teal-500">
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a href="#contact"
          className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg hover:shadow-teal-500/30 hover:scale-105 transition-all duration-200">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          Book Appointment
        </a>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-navy-800' : 'text-white'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-navy-50 px-5 py-4 flex flex-col gap-4 shadow-xl">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
              className="text-navy-700 font-medium py-1 hover:text-teal-500 transition-colors">
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}
            className="bg-gradient-to-r from-teal-500 to-teal-600 text-white text-center font-semibold py-3 rounded-full shadow">
            Book Appointment
          </a>
        </div>
      )}
    </header>
  )
}
