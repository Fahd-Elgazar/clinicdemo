import React from 'react'

const images = [
  '/images/gallery1.jpeg',
  '/images/gallery2.jpeg',
  '/images/gallery3.jpeg',
  '/images/gallery4.jpeg',
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5">

        <div className="text-center mb-16">
          <span className="text-teal-500 font-semibold text-sm uppercase tracking-widest">
            Clinic Gallery
          </span>

          <h2 className="font-display text-4xl md:text-5xl text-navy-900 font-bold mt-3 mb-4">
            Our Clinic
          </h2>

          <p className="text-navy-400 max-w-2xl mx-auto font-body">
            Take a look inside our modern dental environment and patient-centered facilities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-3xl shadow-xl bg-white"
            >
              <img
                src={image}
                alt={`Clinic ${index + 1}`}
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-navy-900 to-navy-800 rounded-3xl p-10 md:p-14 text-center">

          <h3 className="font-display text-white text-3xl font-bold mb-4">
            Ready For Your Visit?
          </h3>

          <p className="text-white/70 max-w-xl mx-auto mb-8">
            Book a consultation today and discover a comfortable, modern dental experience.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-400 to-teal-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:scale-105 transition-transform"
          >
            Book Appointment
          </a>

        </div>
      </div>
    </section>
  )
}