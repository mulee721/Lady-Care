import { Link } from 'react-router-dom'

const doctors = [
  {
    id: 1,
    name: 'Dr. Nabil Mahmoud',
    specialty: 'Dermatology',
    fee: 600,
    image: 'https://images.unsplash.com/photo-1612349317150-e72c91e6f3ce?w=300&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'Dr. Asmaa Mahmoud',
    specialty: 'Laser Therapy',
    fee: 500,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Dr. Mark Goseph',
    specialty: 'Plastic Surgery',
    fee: 800,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cosmetic Dermatology',
    fee: 700,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
  },
]

export default function Doctors() {
  return (
    <div className="min-h-screen bg-bg-light py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest text-text-muted mb-4">
            OUR SPECIALISTS
          </p>
          <h1 className="text-4xl font-bold text-text-dark mb-4">
            Meet Our Specialists
          </h1>
          <p className="text-text-muted max-w-2xl mx-auto">
            Our team of certified professionals is dedicated to providing personalized skincare and beauty treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="card">
              <div className="mb-6">
                <p className="text-xs uppercase tracking-widest text-text-muted mb-4">
                  Consultation Fee
                </p>
                <p className="text-2xl font-bold text-text-dark mb-4">
                  {doctor.fee}.00 EGP
                </p>
                <Link
                  to="/login"
                  className="w-full btn btn-primary text-center block"
                >
                  Book Appointment
                </Link>
              </div>

              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-32 h-32 rounded-full object-cover mx-auto mb-6 border-4 border-primary"
              />

              <div className="text-center">
                <p className="text-xs uppercase tracking-widest text-text-muted mb-2">
                  OUR SPECIALIST
                </p>
                <h3 className="text-xl font-bold text-text-dark mb-2">
                  {doctor.name}
                </h3>
                <p className="text-text-muted">
                  {doctor.specialty}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
