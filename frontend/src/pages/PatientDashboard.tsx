import { useNavigate } from 'react-router-dom'

export default function PatientDashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-bg-light">
      <div className="bg-text-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h2 className="text-xl font-bold">Skin & Body Clinic</h2>
            <div className="flex items-center space-x-4">
              <span className="text-sm">patient@email.com</span>
              <button 
                onClick={handleLogout}
                className="text-sm hover:text-gray-300"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            <button className="py-4 px-2 border-b-2 border-primary text-primary font-medium">Dashboard</button>
            <button className="py-4 px-2 text-text-muted hover:text-text-dark transition">Profile</button>
            <button className="py-4 px-2 text-text-muted hover:text-text-dark transition">My Appointments</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-xs uppercase tracking-widest text-text-muted mb-4">LADYCARE - SKIN & BODY CLINIC</p>
        <h1 className="text-4xl font-bold text-text-dark mb-2">Book an Appointment</h1>
        <p className="text-text-muted mb-12">Choose your service, preferred date, and available time.</p>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <p className="text-green-800 font-semibold">Your appointment has been booked successfully</p>
          <p className="text-sm text-green-700 mt-2"><strong>Doctor:</strong> Andrew Goseph</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-bold text-text-dark mb-6">Select Service</h3>
            <select className="input w-full mb-4">
              <option>-- Choose a service --</option>
              <option>Botox</option>
              <option>Face Peeling</option>
              <option>Hydra Facial</option>
            </select>
            <h3 className="text-lg font-bold text-text-dark mb-6 mt-8">Appointment Date</h3>
            <input type="date" className="input w-full" />
          </div>

          <div>
            <h3 className="text-lg font-bold text-text-dark mb-6">Select Time</h3>
            <select className="input w-full">
              <option>-- Select a time --</option>
              <option>09:00 AM</option>
              <option>10:00 AM</option>
              <option>11:00 AM</option>
            </select>
          </div>
        </div>

        <div className="mt-12 flex gap-4">
          <button className="btn btn-primary">Confirm Appointment</button>
          <button className="btn btn-outline">Cancel</button>
        </div>
      </div>
    </div>
  )
}
