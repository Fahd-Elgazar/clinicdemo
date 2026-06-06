import React from 'react'

const reviews = [
  {
    name: 'Patient Review',
    role: 'Cosmetic Dentistry',
    rating: 5,
    text: 'Professional service, modern equipment, and a comfortable experience from consultation to treatment.',
    initials: 'PR',
    gradient: 'from-teal-500 to-navy-600',
    date: '',
  },
  {
    name: 'Patient Review',
    role: 'Dental Implants',
    rating: 5,
    text: 'The clinic team was attentive and professional throughout the treatment process.',
    initials: 'PR',
    gradient: 'from-navy-600 to-teal-500',
    date: '',
  },
  {
    name: 'Patient Review',
    role: 'Orthodontics',
    rating: 5,
    text: 'Excellent care, clear communication, and a welcoming environment.',
    initials: 'PR',
    gradient: 'from-navy-700 to-teal-600',
    date: '',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-navy-950 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl pointer-events-none"/>
      <div className="absolute top-10 right-1/4 w-64 h-64 rounded-full bg-navy-500/20 blur-3xl pointer-events-none"/>

      <div className="max-w-7xl mx-auto px-5 relative z-10">
        <div className="text-center mb-16">
          <span className="text-teal-400 font-semibold text-sm uppercase tracking-widest">Patient Stories</span>
          <h2 className="font-display text-4xl md:text-5xl text-white font-bold mt-3 mb-4">
            Patient Experiences
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-gold-400 fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              ))}
            </div>
            <span className="text-white font-bold">★★★★★</span>
            <span className="text-white/40 text-sm">Quality Care & Patient Satisfaction</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-7 card-hover hover:border-teal-500/30 group">
              {/* Quote icon */}
              <svg className="w-8 h-8 text-teal-500/40 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
              </svg>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(r.rating)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-gold-400 fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
              </div>

              <p className="text-white/60 text-sm leading-relaxed mb-6 group-hover:text-white/75 transition-colors">
                "{r.text}"
              </p>

              <div className="flex items-center gap-3 border-t border-white/10 pt-5">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${r.gradient} flex items-center justify-center text-white text-sm font-bold shrink-0 shadow-lg`}>
                  {r.initials}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{r.name}</p>
                  <p className="text-teal-400/70 text-xs">{r.role}</p>
                </div>
                <span className="ml-auto text-white/30 text-xs">{r.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Google / Social Proof Bar */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 bg-white/5 border border-white/10 rounded-2xl p-6">
          {[
            { platform: 'Google', rating: '4.9/5', reviews: '1,800+ reviews' },
            { platform: 'Facebook', rating: '4.8/5', reviews: '420+ reviews' },
            { platform: 'Verified', rating: '98%', reviews: 'Patient satisfaction' },
          ].map((p, i) => (
            <div key={i} className="text-center">
              <p className="text-white font-bold text-lg">{p.rating}</p>
              <p className="text-teal-400 text-xs font-semibold">{p.platform}</p>
              <p className="text-white/30 text-xs">{p.reviews}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
