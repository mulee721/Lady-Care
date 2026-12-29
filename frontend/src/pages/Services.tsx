import { Link } from 'react-router-dom'

const services = [
  { id: 1, name: 'Botox & Fillers', description: 'Advanced anti-aging treatments to reduce wrinkles and restore volume naturally.', icon: '💉', price: 3000 },
  { id: 2, name: 'Chemical Peeling', description: 'Professional skin resurfacing to improve texture, tone, and overall skin appearance.', icon: '✨', price: 2000 },
  { id: 3, name: 'Hydra Facial', description: 'Deep cleansing and hydrating treatment using advanced vortex technology.', icon: '💧', price: 1000 },
  { id: 4, name: 'Laser Therapy', description: 'Cutting-edge laser treatments for hair removal, acne scars, and skin rejuvenation.', icon: '🔆', price: 2000 },
  { id: 5, name: 'Lip Enhancement', description: 'Professional lip fillers and treatments to enhance lip shape and fullness.', icon: '💄', price: 1500 },
  { id: 6, name: 'Facial Treatments', description: 'Customized facials tailored to your specific skin type and concerns.', icon: '🌟', price: 800 },
  { id: 7, name: 'Microdermabrasion', description: 'Skin resurfacing treatment to improve skin texture and appearance.', icon: '✨', price: 900 },
  { id: 8, name: 'Acne Treatment', description: 'Specialized treatments for acne management and prevention.', icon: '🌸', price: 1200 },
]

export default function Services() {
  return (
    <div className="bg-bg-light">
      {/* Header */}
      <section className="bg-white py-16 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-widest text-primary mb-4">
            OUR SERVICES
          </p>
          <h1 className="text-5xl font-bold text-text-dark mb-6">
            Professional Skin & Beauty Services
          </h1>
          <p className="text-lg text-text-muted max-w-3xl mx-auto">
            Discover our comprehensive range of dermatological and aesthetic services designed to enhance your natural beauty and boost your confidence. All treatments are performed by board-certified professionals using state-of-the-art technology.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-bg-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.id} className="card-hover">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-text-dark mb-3">{service.name}</h3>
                <p className="text-text-muted mb-4">{service.description}</p>
                <p className="text-primary font-bold text-lg mb-6">{service.price}.00 EGP</p>
                <Link to="/login" className="inline-block btn btn-primary text-sm">
                  Book Now →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-text-dark mb-16">
            Why Choose LadyCare Services?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-5xl mb-4">🏥</div>
              <h3 className="text-xl font-bold text-text-dark mb-3">Professional Expertise</h3>
              <p className="text-text-muted">
                Our team consists of board-certified dermatologists and aestheticians with years of professional experience.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🔬</div>
              <h3 className="text-xl font-bold text-text-dark mb-3">Advanced Technology</h3>
              <p className="text-text-muted">
                We use cutting-edge medical-grade equipment and the latest techniques for optimal results.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-xl font-bold text-text-dark mb-3">Personalized Treatment</h3>
              <p className="text-text-muted">
                Each service is customized to your unique skin type and specific concerns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Book Your Treatment?
          </h2>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to schedule a consultation with one of our specialists.
          </p>
          <Link to="/login" className="inline-block bg-white text-primary-dark px-8 py-3 rounded-lg font-semibold hover:bg-bg-light transition">
            Book Your Appointment →
          </Link>
        </div>
      </section>
    </div>
  )
}
