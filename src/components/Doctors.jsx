import React from 'react'

const doctors = [
  {
    name: 'Experienced Dental Team',
    role: 'General & Cosmetic Dentistry',
    experience: 'Patient-Centered Care',
    education: 'Our team combines experience, modern techniques, and a commitment to exceptional patient care.',
    specialties: ['Dental Implants', 'Smile Design', 'Preventive Care'],
    initials: 'DT',
    gradient: 'from-navy-600 to-teal-500',
  },
  {
    name: 'Advanced Specialists',
    role: 'Orthodontics & Restorative Care',
    experience: 'Modern Technology',
    education: 'Using advanced tools and treatment methods to deliver comfortable and effective dental solutions.',
    specialties: ['Orthodontics', 'Teeth Whitening', 'Digital Dentistry'],
    initials: 'AS',
    gradient: 'from-teal-600 to-navy-700',
  },
]

export default function Doctors() {
  return (
    <section id="doctors" className="py-24 bg-gradient-to-b from-white to-navy-50">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-16">
          <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest">Our Team</span>
          <h2 className="font-display text-4xl md:text-5xl text-navy-900 font-bold mt-3 mb-4">
            Meet Our <span className="italic text-gradient">Specialists</span>
          </h2>
          <p className="text-navy-400 max-w-lg mx-auto font-body">
            World-class expertise delivered with a personal touch. Our doctors are leaders in their fields.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {doctors.map((doc, i) => (
            <div key={i} className="group bg-white rounded-3xl overflow-hidden shadow-xl shadow-navy-100/60 card-hover border border-navy-50">
              {/* Top Banner */}
              <div className={`h-40 bg-gradient-to-br ${doc.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs><pattern id={`p${i}`} width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="1.5" fill="white"/></pattern></defs>
                    <rect width="100%" height="100%" fill={`url(#p${i})`}/>
                  </svg>
                </div>
                {/* Decorative circles */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-white/10"/>
                <div className="absolute -top-8 -left-8 w-28 h-28 rounded-full bg-white/5"/>
              </div>

              {/* Avatar */}
              <div className="relative -mt-14 px-7">
                <img
                  src={`/images/doctor${i + 1}.png`}
                  alt={doc.name}
                  className="w-32 h-32 rounded-2xl object-cover shadow-2xl border-4 border-white"
                />
              </div>

              <div className="px-7 pb-7 pt-3">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <h3 className="font-display text-navy-900 text-xl font-bold">{doc.name}</h3>
                    <p className="text-teal-500 text-sm font-medium mt-0.5">{doc.role}</p>
                  </div>
                  <span className="bg-navy-50 text-navy-600 text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap ml-2 mt-1">
                    {doc.experience}
                  </span>
                </div>

                <p className="text-navy-400 text-xs mt-3 mb-4 leading-relaxed">{doc.education}</p>

                <div className="border-t border-navy-50 pt-4">
                  <p className="text-navy-500 text-xs font-semibold uppercase tracking-wider mb-3">Specialties</p>
                  <div className="flex flex-wrap gap-2">
                    {doc.specialties.map((s, j) => (
                      <span key={j} className="bg-teal-50 text-teal-600 text-xs font-medium px-3 py-1.5 rounded-full border border-teal-100">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <a href="#contact"
                  className={`mt-5 w-full flex items-center justify-center gap-2 bg-gradient-to-r ${doc.gradient} text-white text-sm font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                  Book Appointment
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
