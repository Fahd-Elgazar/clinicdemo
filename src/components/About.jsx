import React from 'react'

const advantages = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
      </svg>
    ),
    title: 'Cutting-Edge Technology',
    desc: 'From 3D digital X-rays to laser dentistry and same-day crowns — we leverage the latest innovations for precise, comfortable treatment.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
      </svg>
    ),
    title: 'Patient-First Philosophy',
    desc: 'We combine empathetic care with clinical excellence, ensuring every visit is comfortable, transparent, and tailored to your unique needs.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
      </svg>
    ),
    title: 'Expert Specialists',
    desc: 'Our team of internationally trained dental specialists brings decades of combined expertise across all fields of modern dentistry.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual Side */}
          <div className="relative">
            {/* Main image placeholder */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-navy-900 to-navy-700 aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 shadow-2xl">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10">
                <div className="w-20 h-20 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-4">
                  <svg className="w-10 h-10 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                  </svg>
                </div>
                <h3 className="font-display text-white text-2xl font-bold mb-2">Smile Craft Dental Center
</h3>
                <p className="text-white/50 text-sm leading-relaxed">State-of-the-art facility designed for your comfort and health</p>
              </div>
              {/* Overlay gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-navy-900/80 to-transparent"/>
              {/* Decorative lines */}
              <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-teal-400/30 rounded-tr-3xl m-4"/>
              <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-teal-400/30 rounded-bl-3xl m-4"/>
            </div>

            {/* Floating card */}
            <div className="absolute -right-4 top-12 bg-white rounded-2xl p-5 shadow-2xl border border-navy-50 hidden lg:block">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                  <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                </div>
                <div>
                  <p className="text-navy-900 font-bold text-sm">Top Rated Clinic</p>
                  <div className="flex gap-0.5 mt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3 h-3 text-gold-400 fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-navy-400 text-xs">Google's #1 dental clinic in Cairo</p>
            </div>

            {/* Years badge */}
            <div className="absolute -left-4 bottom-16 bg-gradient-to-br from-navy-700 to-navy-900 rounded-2xl p-5 shadow-2xl hidden lg:block">
              <p className="font-display text-4xl font-bold text-white">15+</p>
              <p className="text-teal-400 text-xs font-medium mt-1">Years of Excellence</p>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="font-display text-4xl md:text-5xl text-navy-900 font-bold mt-3 mb-6 leading-tight">
              Where Precision Meets<br/>
              <span className="italic text-gradient">Compassionate Care</span>
            </h2>
            <p className="text-navy-500 leading-relaxed mb-4 font-body">
              Founded in 2009, Smile Craft Dental Center has been Cairo's trusted destination for comprehensive dental care. Our clinic blends clinical precision with a warm, welcoming atmosphere, making every patient feel at ease — from routine checkups to complex smile transformations.
            </p>
            <p className="text-navy-500 leading-relaxed mb-10 font-body">
              We believe a healthy smile is the foundation of confidence and wellbeing. With internationally trained specialists, advanced digital dentistry tools, and a commitment to pain-free treatment, we deliver results that exceed expectations.
            </p>

            {/* Advantages */}
            <div className="flex flex-col gap-5">
              {advantages.map((adv, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-navy-50 transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-600 to-teal-500 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                    {adv.icon}
                  </div>
                  <div>
                    <h3 className="text-navy-900 font-semibold mb-1">{adv.title}</h3>
                    <p className="text-navy-400 text-sm leading-relaxed">{adv.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
