import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import aboutImage from '../images/about.jpeg'

interface NavItem {
  id: string
  label: string
  href: string
}

export default function Home() {
  const [activeSection, setActiveSection] = useState('hero')

  const navigationItems: NavItem[] = [
    { id: 'hero', label: 'Home', href: '#hero' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'doctors', label: 'Our Doctors', href: '#doctors' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'about', label: 'About Us', href: '#about' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const sections = navigationItems.map(item => item.id)
      
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      // Scroll to show the section with its content
      const headerOffset = 85 // Space for sticky navbar
      const elementTop = element.offsetTop // Absolute position from page top
      const scrollPosition = elementTop - headerOffset

      window.scrollTo({
        top: scrollPosition,
        behavior: 'smooth'
      })
      setActiveSection(sectionId)
    }
  }

  return (
    <div className="bg-bg-light">
      {/* Page Navigation Indicators */}
      <div className="fixed right-0 top-1/2 transform -translate-y-1/2 hidden lg:flex flex-col gap-6 pr-8 z-40">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="relative group transition-all duration-300"
            title={item.label}
          >
            <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === item.id 
                ? 'bg-primary scale-125' 
                : 'bg-border-light hover:bg-primary'
            }`} />
            <span className="absolute right-6 top-1/2 transform -translate-y-1/2 text-xs font-semibold text-text-muted opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-white px-2 py-1 rounded shadow-md">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* Hero Section */}
      <section id="hero" className="bg-white py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <p className="text-xs uppercase tracking-widest text-text-muted mb-4">
                SKIN & BODY CARE CLINIC
              </p>
              <h1 className="text-5xl md:text-6xl font-bold text-text-dark mb-6">
                Your Beauty, <span className="text-primary">Our</span> Passion.
                Your Confidence, <span className="text-primary">Our</span> Priority.
              </h1>
              <p className="text-lg text-text-muted mb-8">
                Discover personalized skincare and beauty treatments with professional care designed to help you look and feel your best.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link to="/login" className="btn btn-primary">
                  Book an Appointment
                </Link>
                <button 
                  onClick={() => scrollToSection('experience')}
                  className="btn btn-outline"
                >
                  Discover LadyCare
                </button>
              </div>
            </div>

            {/* Right Image with rounded display */}
            <div className="relative flex justify-center items-center">
              <div className="relative w-full max-w-lg">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=800&fit=crop" 
                  alt="LadyCare Consultation" 
                  className="rounded-full object-cover w-full aspect-square shadow-2xl"
                />
                {/* Optional: Add a subtle gradient overlay */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us / Experience Section */}
      <section id="experience" className="bg-bg-light py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-widest text-primary mb-4">
              WHY CHOOSE US
            </p>
            <h2 className="text-4xl font-bold text-text-dark mb-4">
              THE LADYCARE EXPERIENCE
            </h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              Care Designed Around You - Experience the difference professional care makes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '👩‍⚕️',
                title: 'Expert Specialists',
                description: 'Our team of certified dermatologists and aestheticians bring years of experience to every treatment. Each specialist is dedicated to excellence and your satisfaction.'
              },
              {
                icon: '✨',
                title: 'Personalized Care',
                description: 'We understand your unique needs and create customized treatment plans tailored just for you. No two patients are the same, and neither are our solutions.'
              },
              {
                icon: '🏥',
                title: 'State-of-the-Art Facility',
                description: 'Modern equipment and comfortable environment designed for your relaxation and care. We invest in the latest technology for the best results.'
              }
            ].map((item, idx) => (
              <div key={idx} className="card-hover text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-text-dark mb-3">{item.title}</h3>
                <p className="text-text-muted mb-4">{item.description}</p>
                <div className="pt-4 border-t border-border-light">
                  <p className="text-primary font-semibold text-sm">Learn more about our {item.title.toLowerCase()}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info under Experience */}
          <div className="mt-16 bg-white rounded-lg shadow-sm p-8 border-l-4 border-primary">
            <h3 className="text-2xl font-bold text-text-dark mb-4">Why LadyCare Stands Out</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="text-2xl flex-shrink-0">🎓</div>
                <div>
                  <h4 className="font-bold text-text-dark mb-2">Certified Excellence</h4>
                  <p className="text-text-muted">Our entire team is board-certified with international qualifications and ongoing professional development.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-2xl flex-shrink-0">🔬</div>
                <div>
                  <h4 className="font-bold text-text-dark mb-2">Advanced Methods</h4>
                  <p className="text-text-muted">We combine cutting-edge technology with proven skincare methodologies for optimal results.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-2xl flex-shrink-0">❤️</div>
                <div>
                  <h4 className="font-bold text-text-dark mb-2">Patient-Centric Approach</h4>
                  <p className="text-text-muted">Your comfort, safety, and satisfaction are our top priorities in every treatment.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-2xl flex-shrink-0">✅</div>
                <div>
                  <h4 className="font-bold text-text-dark mb-2">Proven Results</h4>
                  <p className="text-text-muted">Over a decade of delivering transformative results for thousands of satisfied patients.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Doctors Section */}
      <section id="doctors" className="bg-white py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-widest text-primary mb-4">
              WHAT WE OFFER
            </p>
            <h2 className="text-4xl font-bold text-text-dark mb-6">
              Our Premium Services
            </h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              We offer a comprehensive range of dermatological and aesthetic services designed to enhance your natural beauty and boost your confidence.
            </p>
          </div>

          <div className="overflow-x-auto pb-4 scroll-smooth">
            <div className="flex gap-8 min-w-full md:grid md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: '💉',
                name: 'Botox & Fillers',
                description: 'Advanced anti-aging treatments to reduce wrinkles and restore volume naturally. Achieve a refreshed, youthful appearance.',
                benefits: ['Reduces fine lines', 'Restores volume', 'Natural results']
              },
              {
                icon: '✨',
                name: 'Chemical Peeling',
                description: 'Professional skin resurfacing to improve texture, tone, and overall skin appearance. Perfect for all skin types.',
                benefits: ['Improves texture', 'Brighter skin', 'Reduces scars']
              },
              {
                icon: '💧',
                name: 'Hydra Facial',
                description: 'Deep cleansing and hydrating treatment using advanced vortex technology. No downtime required.',
                benefits: ['Deep cleansing', 'Hydration boost', 'Instant glow']
              },
              {
                icon: '🔆',
                name: 'Laser Therapy',
                description: 'Cutting-edge laser treatments for hair removal, acne scars, and skin rejuvenation. Fast and effective.',
                benefits: ['Hair removal', 'Scar reduction', 'Skin rejuvenation']
              },
              {
                icon: '💄',
                name: 'Lip Enhancement',
                description: 'Professional lip fillers and treatments to enhance lip shape and fullness. Custom results tailored to you.',
                benefits: ['Enhanced shape', 'Better definition', 'Natural look']
              },
              {
                icon: '🌟',
                name: 'Facial Treatments',
                description: 'Customized facials tailored to your specific skin type and concerns. Relaxing and rejuvenating experience.',
                benefits: ['Customized care', 'Relaxation', 'Healthy glow']
              }
            ].map((service, idx) => (
              <div key={idx} className="card-hover group flex-shrink-0 w-full md:flex-shrink md:w-auto">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-text-dark mb-3">{service.name}</h3>
                <p className="text-text-muted mb-4">{service.description}</p>
                
                {/* Benefits - Previously hidden, now visible */}
                <div className="mb-4 pb-4 border-t border-border-light">
                  <p className="text-xs font-semibold text-primary mb-2 uppercase">KEY BENEFITS:</p>
                  <ul className="space-y-1">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="text-sm text-text-muted flex items-center gap-2">
                        <span className="text-primary">•</span> {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to="/login" className="inline-block btn btn-primary text-sm w-full text-center">
                  Book Service →
                </Link>
              </div>
            ))}
            </div>
          </div>

          {/* Service Info Section */}
          <div className="bg-primary bg-opacity-10 rounded-lg p-8 mb-8 border-l-4 border-primary">
            <h3 className="text-2xl font-bold text-text-dark mb-4">About Our Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-bold text-primary mb-2">Consultation</h4>
                <p className="text-text-muted text-sm">Every service starts with a thorough consultation to understand your goals and expectations.</p>
              </div>
              <div>
                <h4 className="font-bold text-primary mb-2">Customization</h4>
                <p className="text-text-muted text-sm">All treatments are customized to your skin type, concerns, and desired results.</p>
              </div>
              <div>
                <h4 className="font-bold text-primary mb-2">Follow-up Care</h4>
                <p className="text-text-muted text-sm">We provide detailed aftercare instructions and are available for follow-up consultations.</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link to="/services" className="inline-block btn btn-primary">
              View All Services with Pricing →
            </Link>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="services" className="bg-bg-light py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-widest text-primary mb-4">
              OUR SPECIALISTS
            </p>
            <h2 className="text-4xl font-bold text-text-dark mb-6">
              Meet Our Specialists
            </h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              Our team of certified professionals is dedicated to providing personalized skincare and beauty treatments. Each doctor brings unique expertise and years of experience.
            </p>
          </div>

          <div className="overflow-x-auto pb-4 scroll-smooth">
            <div className="flex gap-8 min-w-full md:grid md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                id: 1,
                name: 'Dr. Nabil Mahmoud',
                specialty: 'Dermatology',
                fee: 600,
                experience: '15+ years',
                certifications: 'Board-Certified',
                image: 'https://images.unsplash.com/photo-1612349317150-e72c91e6f3ce?w=300&h=300&fit=crop',
              },
              {
                id: 2,
                name: 'Dr. Asmaa Mahmoud',
                specialty: 'Laser Therapy',
                fee: 500,
                experience: '12+ years',
                certifications: 'Board-Certified',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
              },
              {
                id: 3,
                name: 'Dr. Mark Goseph',
                specialty: 'Plastic Surgery',
                fee: 800,
                experience: '18+ years',
                certifications: 'Board-Certified',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
              },
              {
                id: 4,
                name: 'Dr. Sarah Johnson',
                specialty: 'Cosmetic Dermatology',
                fee: 700,
                experience: '14+ years',
                certifications: 'Board-Certified',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
              },
            ].map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow flex-shrink-0 w-full md:flex-shrink md:w-auto overflow-hidden">
                {/* Top Section: Consultation Fee and Button */}
                <div className="bg-gray-50 p-6 border-b border-gray-200">
                  <div className="text-center mb-4">
                    <p className="text-xs uppercase tracking-wider text-text-muted mb-2">Consultation Fee</p>
                    <p className="text-2xl font-bold text-text-dark">{doctor.fee}.00 EGP</p>
                  </div>
                  <button className="w-full bg-[#4a3a26] hover:bg-[#3d2f1f] text-white font-semibold py-3 rounded-lg transition-colors">
                    Book Appointment →
                  </button>
                </div>

                {/* Bottom Section: Doctor Info */}
                <div className="p-6 text-center">
                  <div className="w-40 h-40 mx-auto mb-4">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="w-full h-full object-cover rounded-full shadow-lg"
                    />
                  </div>
                  
                  <p className="text-xs uppercase tracking-wider text-text-muted mb-2">OUR SPECIALIST</p>
                  <h3 className="text-xl font-bold text-text-dark mb-2">{doctor.name}</h3>
                  <p className="text-primary font-semibold mb-4">{doctor.specialty}</p>
                  
                  {/* Doctor Details */}
                  <div className="space-y-1 text-sm text-text-muted">
                    <p><span className="font-semibold">Experience:</span> {doctor.experience}</p>
                    <p><span className="font-semibold">Status:</span> {doctor.certifications}</p>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>

          {/* Doctor Info Section */}
          <div className="bg-white rounded-lg shadow-sm p-8 border-l-4 border-secondary mb-8">
            <h3 className="text-2xl font-bold text-text-dark mb-4">Meet Your Doctors</h3>
            <p className="text-text-muted mb-6">
              All our doctors are board-certified dermatologists and aesthetic specialists with international qualifications. They undergo continuous professional development to stay at the forefront of dermatological and aesthetic medicine. Each doctor specializes in different areas, allowing us to provide comprehensive care for all your skincare needs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <span className="text-2xl flex-shrink-0">🏆</span>
                <div>
                  <h4 className="font-bold text-text-dark mb-1">Award-Winning Care</h4>
                  <p className="text-sm text-text-muted">Our doctors have been recognized for excellence in dermatological care.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl flex-shrink-0">👥</span>
                <div>
                  <h4 className="font-bold text-text-dark mb-1">Experienced Team</h4>
                  <p className="text-sm text-text-muted">Combined experience of over 60+ years in skincare and aesthetic medicine.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link to="/doctors" className="inline-block btn btn-outline">
              View All Doctors & Book Consultation →
            </Link>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="bg-white py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left Image with Welcome Overlay */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={aboutImage} 
                  alt="About LadyCare Clinic" 
                  className="w-full h-auto object-cover"
                />
                {/* Welcome Card Overlay */}
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-6 py-4 rounded-lg shadow-lg">
                  <p className="text-[10px] uppercase tracking-widest text-text-muted mb-1 font-semibold">
                    WELCOME TO
                  </p>
                  <h3 className="text-xl font-bold text-text-dark">
                    LadyCare Clinic
                  </h3>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:pt-8">
              <p className="text-xs uppercase tracking-widest text-primary mb-4 font-semibold">
                ABOUT LADYCARE
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-6 leading-tight">
                We're Committed to Your Beauty & Wellness
              </h2>
              <p className="text-base text-text-muted mb-4 leading-relaxed">
                LadyCare is a premier skin and body clinic dedicated to providing exceptional dermatological and aesthetic services. With over a decade of excellence, we have established ourselves as a trusted destination for women seeking professional skincare and beauty treatments.
              </p>
              <p className="text-base text-text-muted leading-relaxed">
                Our mission is simple yet powerful: to help every woman feel confident and beautiful in her own skin. We combine cutting-edge technology with time-tested skincare methodologies to deliver results that exceed expectations. From laser therapies to rejuvenating facials and advanced cosmetic procedures, we offer a comprehensive range of treatments tailored to your individual needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Info Section */}
      <section className="bg-text-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Navigation</h4>
              <div className="space-y-2">
                {navigationItems.map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block text-text-muted hover:text-primary transition text-sm"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Our Services</h4>
              <div className="space-y-2 text-sm text-text-muted">
                <p>• Botox & Fillers</p>
                <p>• Chemical Peeling</p>
                <p>• Laser Therapy</p>
                <p>• Facial Treatments</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Contact Information</h4>
              <div className="space-y-2 text-sm text-text-muted">
                <p>📍 LadyCare Clinic</p>
                <p>Skin & Body Care Center</p>
                <p>Book your appointment today</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
