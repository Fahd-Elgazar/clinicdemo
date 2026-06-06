import React, { useState } from 'react'

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
      </svg>
    ),
    label: 'Phone',
    value: '+20 100 000 0000',
    sub: 'Sat–Thu: 9 AM – 9 PM',
    href: 'tel:+201000000000',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
    label: 'Email',
    value: 'hello@elitedental.eg',
    sub: 'We reply within 2 hours',
    href: 'mailto:hello@elitedental.eg',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
    label: 'Address',
    value: '14 Hassan Sabri St, Zamalek',
    sub: 'Cairo, Egypt',
    href: 'https://maps.google.com',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', phone: '', service: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-16">
          <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest">Contact Us</span>
          <h2 className="font-display text-4xl md:text-5xl text-navy-900 font-bold mt-3 mb-4">
            Book Your <span className="italic text-gradient">Appointment</span>
          </h2>
          <p className="text-navy-400 max-w-lg mx-auto font-body">
            Reach out and we'll get back to you within the hour. Your smile transformation starts here.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Info + Map */}
          <div className="flex flex-col gap-6">
            {contactInfo.map((c, i) => (
              <a key={i} href={c.href} target={c.label === 'Address' ? '_blank' : undefined} rel="noopener noreferrer"
                className="flex items-start gap-4 p-5 bg-navy-50 rounded-2xl hover:bg-navy-100 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-600 to-teal-500 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                  {c.icon}
                </div>
                <div>
                  <p className="text-navy-400 text-xs font-semibold uppercase tracking-wider mb-0.5">{c.label}</p>
                  <p className="text-navy-900 font-semibold">{c.value}</p>
                  <p className="text-navy-400 text-sm">{c.sub}</p>
                </div>
              </a>
            ))}

            {/* Map Placeholder */}
            <div className="flex-1 min-h-[240px] rounded-2xl overflow-hidden bg-navy-100 relative border border-navy-100">
              <div className="absolute inset-0 bg-gradient-to-br from-navy-200 to-navy-300 flex flex-col items-center justify-center gap-3">
                <div className="w-14 h-14 rounded-full bg-white/70 flex items-center justify-center shadow">
                  <svg className="w-7 h-7 text-navy-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div className="text-center">
                  <p className="text-navy-700 font-semibold">14 Hassan Sabri St, Zamalek</p>
                  <p className="text-navy-500 text-sm">Cairo, Egypt</p>
                </div>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                  className="bg-navy-700 text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-navy-800 transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                  Open in Google Maps
                </a>
              </div>
              {/* Decorative map lines */}
              <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="40%" x2="100%" y2="40%" stroke="#0a1040" strokeWidth="1"/>
                <line x1="0" y1="60%" x2="100%" y2="60%" stroke="#0a1040" strokeWidth="1"/>
                <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#0a1040" strokeWidth="1"/>
                <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#0a1040" strokeWidth="1"/>
              </svg>
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-teal-500/10 blur-2xl pointer-events-none"/>

            <h3 className="font-display text-white text-2xl font-bold mb-1 relative z-10">Send us a Message</h3>
            <p className="text-white/40 text-sm mb-7 relative z-10">We'll confirm your appointment via phone or WhatsApp.</p>

            {submitted && (
              <div className="mb-5 bg-teal-500/20 border border-teal-500/40 rounded-xl p-4 text-teal-300 text-sm font-medium flex items-center gap-2">
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                Message sent! We'll contact you shortly to confirm.
              </div>
            )}

            <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/50 text-xs font-medium uppercase tracking-wider mb-1.5 block">Full Name</label>
                  <input type="text" required placeholder="Your name" value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                    className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal-400/50 focus:bg-white/15 transition-all"/>
                </div>
                <div>
                  <label className="text-white/50 text-xs font-medium uppercase tracking-wider mb-1.5 block">Phone Number</label>
                  <input type="tel" required placeholder="+20 1xx xxx xxxx" value={form.phone}
                    onChange={e => setForm({...form, phone: e.target.value})}
                    className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal-400/50 focus:bg-white/15 transition-all"/>
                </div>
              </div>

              <div>
                <label className="text-white/50 text-xs font-medium uppercase tracking-wider mb-1.5 block">Service Needed</label>
                <select value={form.service} onChange={e => setForm({...form, service: e.target.value})}
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-teal-400/50 focus:bg-white/15 transition-all appearance-none">
                  <option value="" className="bg-navy-900">Select a service</option>
                  {['Dental Implants', 'Teeth Whitening', 'Orthodontics', 'Root Canal Treatment', 'Cosmetic Dentistry', 'Pediatric Dentistry', 'General Checkup'].map(s => (
                    <option key={s} value={s} className="bg-navy-900">{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-white/50 text-xs font-medium uppercase tracking-wider mb-1.5 block">Message (optional)</label>
                <textarea rows={4} placeholder="Tell us about your concern or preferred appointment time..." value={form.message}
                  onChange={e => setForm({...form, message: e.target.value})}
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-teal-400/50 focus:bg-white/15 transition-all resize-none"/>
              </div>

              <button type="submit"
                className="w-full bg-gradient-to-r from-teal-400 to-teal-600 text-white font-semibold py-4 rounded-xl hover:shadow-lg hover:shadow-teal-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                Send Appointment Request
              </button>

              <p className="text-white/30 text-xs text-center">Or reach us directly on WhatsApp for faster response</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
