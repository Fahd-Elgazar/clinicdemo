import React from 'react'

const services = [
  {
    icon: '🦷',
    title: 'Dental Implants',
    desc: 'Permanent, natural-looking tooth replacements using titanium implants and custom-crafted ceramic crowns for a lifetime of confident smiles.',
    highlight: 'Most Popular',
    color: 'from-navy-600 to-navy-800',
  },
  {
    icon: '✨',
    title: 'Teeth Whitening',
    desc: 'Professional laser whitening treatments that brighten your smile by up to 8 shades in a single session — safe, fast, and long-lasting.',
    color: 'from-teal-500 to-teal-700',
  },
  {
    icon: '😬',
    title: 'Orthodontics',
    desc: 'Traditional braces and modern clear aligner systems (Invisalign-compatible) to straighten teeth comfortably at any age.',
    color: 'from-navy-500 to-teal-600',
  },
  {
    icon: '🔬',
    title: 'Root Canal Treatment',
    desc: 'Painless endodontic therapy using rotary instruments and digital apex locators to save infected teeth with maximum precision.',
    color: 'from-navy-700 to-navy-500',
  },
  {
    icon: '💎',
    title: 'Cosmetic Dentistry',
    desc: 'Veneers, bonding, smile makeovers, and gum contouring — artfully crafted to reveal the most beautiful, natural version of your smile.',
    highlight: 'Premium',
    color: 'from-teal-600 to-navy-700',
  },
  {
    icon: '🌟',
    title: 'Pediatric Dentistry',
    desc: 'Gentle, child-friendly dental care designed to make young patients feel safe and excited about oral health from their very first visit.',
    color: 'from-navy-600 to-teal-500',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-navy-950 relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)"/>
        </svg>
      </div>
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl pointer-events-none"/>

      <div className="max-w-7xl mx-auto px-5 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-teal-400 font-semibold text-sm uppercase tracking-widest">Our Services</span>
          <h2 className="font-display text-4xl md:text-5xl text-white font-bold mt-3 mb-4">
            Comprehensive Dental<br/>
            <span className="italic text-teal-400">Solutions</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto font-body">
            From preventive care to smile transformation — every service delivered with unmatched precision and genuine care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div key={i} className="service-card group relative bg-white/5 border border-white/10 rounded-2xl p-7 card-hover hover:border-teal-500/40 cursor-pointer overflow-hidden">
              {/* Top glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 to-teal-500/0 group-hover:from-teal-500/5 group-hover:to-navy-500/5 transition-all duration-500 rounded-2xl"/>

              {s.highlight && (
                <span className="absolute top-4 right-4 bg-teal-500/20 text-teal-400 text-xs font-semibold px-3 py-1 rounded-full border border-teal-500/30">
                  {s.highlight}
                </span>
              )}

              {/* Icon */}
              <div className={`service-icon w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl mb-5 shadow-lg`}>
                {s.icon}
              </div>

              <h3 className="text-white font-display font-semibold text-xl mb-3">{s.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors">{s.desc}</p>

              <div className="mt-5 flex items-center gap-2 text-teal-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a href="#contact"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold px-8 py-4 rounded-full shadow-xl shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            Schedule a Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
