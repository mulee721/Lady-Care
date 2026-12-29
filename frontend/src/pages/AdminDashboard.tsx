import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const navigate = useNavigate()

  const handleLogout = () => {
    // Clear any stored user data (if you have any)
    // localStorage.removeItem('user')
    // sessionStorage.clear()
    
    // Redirect to login page
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-full px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <h2 className="text-lg font-bold">Skin & Body</h2>
              <span className="text-xs text-gray-400 uppercase tracking-wider">Beauty Clinic</span>
            </div>
            <div className="flex items-center space-x-6">
              <span className="text-sm text-gray-300">Admin</span>
              <button 
                onClick={handleLogout}
                className="text-sm bg-white text-gray-900 px-4 py-1.5 rounded hover:bg-gray-100 transition font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-full px-8">
          <div className="flex space-x-1 overflow-x-auto">
            {['Dashboard', 'Doctors', 'Specializations', 'Admins', 'Patients', 'Appointments', 'Reports', 'Services'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`py-4 px-6 text-sm font-medium whitespace-nowrap transition relative ${
                  activeTab === tab.toLowerCase()
                    ? 'text-gray-900 border-b-2 border-gray-900'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Dashboard Content */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Page Header */}
            <div className="mb-12">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-3 font-semibold">
                ADMINISTRATION
              </p>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Dashboard
              </h1>
              <p className="text-gray-600">
                Overview of your clinic management system.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { label: 'Total Doctors', value: '10' },
                { label: 'Active Doctors', value: '6' },
                { label: 'Pending Doctors', value: '0' },
                { label: 'Specializations', value: '5' },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                  <p className="text-sm text-gray-500 mb-2">{stat.label}</p>
                  <p className="text-4xl font-bold text-gray-900">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Management Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Doctor Approval Card */}
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                      DOCTOR MANAGEMENT
                    </p>
                    <h3 className="text-xl font-bold text-gray-900">Doctor Approval</h3>
                  </div>
                  <button className="text-sm border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition font-medium">
                    View Doctors
                  </button>
                </div>
                <div className="bg-gray-50 border-l-4 border-gray-900 p-4 rounded">
                  <p className="font-semibold text-gray-900 mb-1">All doctors are approved.</p>
                  <p className="text-sm text-gray-600">There are currently no pending doctor approvals.</p>
                </div>
              </div>

              {/* Specializations Card */}
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                      SPECIALIZATIONS
                    </p>
                    <h3 className="text-xl font-bold text-gray-900">Clinic Specializations</h3>
                  </div>
                  <button className="text-sm border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition font-medium">
                    Manage
                  </button>
                </div>
                <div className="bg-gray-50 border-l-4 border-gray-900 p-4 rounded">
                  <p className="font-semibold text-gray-900 mb-1">5 specialization(s) available.</p>
                  <p className="text-sm text-gray-600">These specializations can be assigned when adding doctors.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Tabs - Placeholder */}
        {activeTab !== 'dashboard' && (
          <div className="bg-white rounded-lg p-16 text-center shadow-sm border border-gray-200">
            <p className="text-gray-600 text-lg font-medium">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} content coming soon...
            </p>
            <p className="text-gray-400 text-sm mt-2">This section is under development</p>
          </div>
        )}
      </div>
    </div>
  )
}
