import React from 'react'

const links = {
  Services: ['Dental Checkups', 'Teeth Whitening', 'Orthodontics', 'Smile Design', 'Dental Implants', 'Emergency Care'],
  'Quick Links': ['About Us', 'Our Doctors', 'Before & After', 'Testimonials', 'Contact Us', 'Emergency Care'],
}

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-600 to-teal-500 flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8 2 5 5.5 5 8c0 1.5.4 2.8 1 3.9L7 20c.3 1.1 1.3 2 2.5 2h5c1.2 0 2.2-.9 2.5-2l1-8.1c.6-1.1 1-2.4 1-3.9 0-2.5-3-6-7-6z"/>
                </svg>
              </div>
              <div>
                <span className="font-display font-bold text-lg text-white leading-none block">Smile Craft Dental Center</span>
                <span className="text-xs text-teal-400 tracking-widest uppercase">Clinic</span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Alexandria's trusted destination for modern dental care. Where your smile is our greatest achievement.
            </p>
            <div className="flex gap-3">
              {/* Social icons */}
              {[
                { href: 'https://facebook.com', label: 'Facebook', d: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
                { href: 'https://instagram.com', label: 'Instagram', d: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z', isLinkedin: true },
              ].map((s, i) => (
                <a key={i} href={s.href}
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/50 hover:text-teal-400 hover:bg-white/20 transition-all">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.d}/>
                  </svg>
                </a>
              ))}
              <a href="https://wa.me/201000000000" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400 hover:bg-green-500/30 transition-all">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.126.553 4.12 1.516 5.854L.057 23.143a.5.5 0 00.6.6l5.289-1.459A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.96 0-3.793-.5-5.393-1.379l-.387-.213-4.011 1.107 1.107-4.011-.213-.387A9.937 9.937 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">{title}</h4>
              <ul className="flex flex-col gap-3">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-white/40 text-sm hover:text-teal-400 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Hours bar */}
        <div className="bg-white/5 rounded-2xl p-5 mb-8 grid sm:grid-cols-3 gap-4 text-center">
          {[
            { day: 'Sat – Wed', hours: '9:00 AM – 9:00 PM' },
            { day: 'Thursday', hours: '9:00 AM – 6:00 PM' },
            { day: 'Friday', hours: 'Emergency Only' },
          ].map((h, i) => (
            <div key={i}>
              <p className="text-white/40 text-xs uppercase tracking-wider mb-0.5">{h.day}</p>
              <p className="text-white text-sm font-semibold">{h.hours}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">© 2025 Smile Craft Dental Center. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
