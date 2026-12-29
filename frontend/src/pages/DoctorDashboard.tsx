import { useNavigate } from 'react-router-dom'

export default function DoctorDashboard() {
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
              <span className="text-sm">doctor@email.com</span>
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
            <button className="py-4 px-2 border-b-2 border-primary text-primary font-medium whitespace-nowrap">Dashboard</button>
            <button className="py-4 px-2 text-text-muted hover:text-text-dark transition whitespace-nowrap">My Services</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-xs uppercase tracking-widest text-text-muted mb-4">DOCTOR PANEL</p>
        <h1 className="text-4xl font-bold text-text-dark mb-2">My Services</h1>
        <p className="text-text-muted mb-12">Services you provide. Changes are managed by the admin.</p>

        <div className="card overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light">
                <th className="text-left py-4 px-4 font-semibold text-text-dark uppercase text-xs tracking-wider">SERVICE</th>
                <th className="text-left py-4 px-4 font-semibold text-text-dark uppercase text-xs tracking-wider">PRICE</th>
                <th className="text-left py-4 px-4 font-semibold text-text-dark uppercase text-xs tracking-wider">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Botox', price: 3000 },
                { name: 'Face peeling', price: 2000 },
                { name: 'Hydra Facial', price: 1000 },
              ].map((service, idx) => (
                <tr key={idx} className="border-b border-border-light">
                  <td className="py-4 px-4 font-semibold text-text-dark">{service.name}</td>
                  <td className="py-4 px-4 font-medium text-text-dark">{service.price}.00 EGP</td>
                  <td className="py-4 px-4">
                    <span className="inline-block px-3 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">Active</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
