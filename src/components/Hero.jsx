import React from 'react'

const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: '12K+', label: 'Happy Patients' },
  { value: '98%', label: 'Success Rate' },
  { value: '20+', label: 'Specialists' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-white via-slate-50 to-teal-50">
      
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-teal-500/5 blur-3xl" />
        <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full bg-navy-400/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-5 py-32 md:py-40 relative z-10 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>
          <div className="inline-flex items-center gap-2 bg-white shadow-md rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
            <span className="text-teal-600 text-xs font-semibold tracking-wider uppercase">
               Modern Dentistry • Smile Design • Implants
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
            <span className="text-navy-900">Your Smile</span>
            <br />
            <span className="italic text-teal-500">Perfected</span>
            <br />
            <span className="text-navy-700 text-4xl md:text-5xl">
              by Experts
            </span>
          </h1>

          <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-xl">
            Providing modern dental care with a focus on comfort, aesthetics, and long-term oral health. Our experienced team helps patients achieve healthier and more confident smiles.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold px-7 py-4 rounded-full shadow-lg hover:scale-105 transition-all duration-300"
            >
              📅 Book Appointment
            </a>

            <a
              href="https://wa.me/201000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-700 font-semibold px-7 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative hidden md:flex justify-center items-center">

          <div className="relative w-[420px] h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-navy-700 to-teal-600">

            <img
              src="/images/hero.png"
              alt="Dental Clinic"
              className="absolute inset-0 w-full h-full object-cover opacity-70"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h3 className="font-display text-3xl font-semibold mb-2">
                Beautiful Smiles
              </h3>
              <p className="text-white/80">
                Crafted with precision and care
              </p>
            </div>
          </div>

          {/* Floating Card */}
          <div className="absolute -left-8 top-20 bg-white rounded-2xl p-4 shadow-xl">
            <p className="font-semibold text-navy-900">
              Modern Equipment
            </p>
            <p className="text-slate-500 text-sm">
              International standards
            </p>
          </div>

          {/* Floating Card */}
          <div className="absolute -right-8 bottom-24 bg-white rounded-2xl p-4 shadow-xl">
            <p className="font-semibold text-navy-900">
              Patient Focused Care
            </p>
            <p className="text-slate-500 text-sm">
              2,400+ happy patients
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-display text-3xl font-bold text-teal-500">
                {s.value}
              </p>
              <p className="text-slate-500 text-xs uppercase tracking-wider">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}