import React, { useState } from 'react'

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
      </svg>
    ),
    label: 'Phone',
    value: '+20 10X XXX XXXX',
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
    value: 'info@smilecraftclinic.com',
    sub: 'We reply within 2 hours',
    href: 'mailto:info@smilecraftclinic.com',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
    label: 'Address',
    value: 'Alexandria, Egypt',
    sub: 'Call for directions',
    href: 'https://maps.google.com',
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    const text =
      `Appointment Request%0A%0A` +
      `Name: ${form.name}%0A` +
      `Phone: ${form.phone}%0A` +
      `Service: ${form.service}%0A` +
      `Message: ${form.message}`

    window.open(
      `https://wa.me/201000000000?text=${text}`,
      '_blank'
    )
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5">

        <div className="text-center mb-16">
          <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest">
            Contact Us
          </span>

          <h2 className="font-display text-4xl md:text-5xl text-navy-900 font-bold mt-3 mb-4">
            Book Your Appointment
          </h2>

          <p className="text-navy-400 max-w-lg mx-auto">
            Contact us directly or send your appointment request through WhatsApp.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          <div className="flex flex-col gap-6">

            {contactInfo.map((c, i) => (
              <a
                key={i}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-5 bg-navy-50 rounded-2xl hover:bg-navy-100 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-600 to-teal-500 text-white flex items-center justify-center">
                  {c.icon}
                </div>

                <div>
                  <p className="text-navy-400 text-xs uppercase font-semibold">
                    {c.label}
                  </p>

                  <p className="text-navy-900 font-semibold">
                    {c.value}
                  </p>

                  <p className="text-navy-400 text-sm">
                    {c.sub}
                  </p>
                </div>
              </a>
            ))}

            <div className="rounded-2xl bg-navy-100 p-10 text-center">
              <h3 className="font-semibold text-navy-900 text-lg">
                Alexandria, Egypt
              </h3>

              <p className="text-navy-500 mt-2">
                Contact us for exact location and directions.
              </p>
            </div>

          </div>

          <div className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-3xl p-8">

            <h3 className="font-display text-white text-2xl mb-2">
              Send Appointment Request
            </h3>

            <p className="text-white/50 mb-6">
              We'll receive your request directly on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                required
                placeholder="Full Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white"
              />

              <input
                type="tel"
                required
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white"
              />

              <select
                value={form.service}
                onChange={(e) =>
                  setForm({ ...form, service: e.target.value })
                }
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white"
              >
                <option value="">Select Service</option>
                <option value="Dental Implants">Dental Implants</option>
                <option value="Teeth Whitening">Teeth Whitening</option>
                <option value="Orthodontics">Orthodontics</option>
                <option value="General Checkup">General Checkup</option>
              </select>

              <textarea
                rows="4"
                placeholder="Message"
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white"
              />

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-teal-400 to-teal-600 text-white font-semibold py-4 rounded-xl hover:opacity-90 transition"
              >
                Send via WhatsApp
              </button>

            </form>

          </div>

        </div>
      </div>
    </section>
  )
}