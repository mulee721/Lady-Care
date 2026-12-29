import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

type UserRole = 'patient' | 'doctor' | 'admin' | null

export default function Login() {
  const navigate = useNavigate()
  const [role, setRole] = useState<UserRole>('patient')
  const [email, setEmail] = useState('Rewan20@gmail.com')
  const [password, setPassword] = useState('••••••••')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (role === 'patient') {
      navigate('/patient-dashboard')
    } else if (role === 'doctor') {
      navigate('/doctor-dashboard')
    } else if (role === 'admin') {
      navigate('/admin-dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-bg-light py-16">
      {/* Main Content Container */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest text-primary mb-6 font-semibold">
            SECURE SANCTUARY ACCESS
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-text-dark mb-6">
            Welcome Back
          </h1>
          <p className="text-lg text-text-muted">
            Sign in to your LadyCare patient or practitioner portal.
          </p>
        </div>

        {/* Role Selection */}
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-text-muted mb-8 font-semibold">
            SELECT PORTAL ROLE
          </p>
          
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-12">
            {/* Patient Button */}
            <button
              onClick={() => setRole('patient')}
              className={`group relative flex items-center gap-2 px-8 py-2.5 rounded-lg font-bold uppercase text-sm tracking-wider transition-all duration-300 ${
                role === 'patient'
                  ? 'bg-[#4a3a26] text-white shadow-lg scale-105'
                  : 'bg-white border-2 border-border-light text-text-muted hover:border-[#4a3a26] hover:text-[#4a3a26] hover:shadow-md'
              }`}
            >
              <span className="text-xl">👤</span>
              PATIENT
              {role === 'patient' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#4a3a26] rotate-45"></div>
              )}
            </button>

            {/* Doctor Button */}
            <button
              onClick={() => setRole('doctor')}
              className={`group relative flex items-center gap-2 px-8 py-2.5 rounded-lg font-bold uppercase text-sm tracking-wider transition-all duration-300 ${
                role === 'doctor'
                  ? 'bg-[#4a3a26] text-white shadow-lg scale-105'
                  : 'bg-white border-2 border-border-light text-text-muted hover:border-[#4a3a26] hover:text-[#4a3a26] hover:shadow-md'
              }`}
            >
              <span className="text-xl">👨‍⚕️</span>
              DOCTOR
              {role === 'doctor' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#4a3a26] rotate-45"></div>
              )}
            </button>

            {/* Admin Button */}
            <button
              onClick={() => setRole('admin')}
              className={`group relative flex items-center gap-2 px-8 py-2.5 rounded-lg font-bold uppercase text-sm tracking-wider transition-all duration-300 ${
                role === 'admin'
                  ? 'bg-[#4a3a26] text-white shadow-lg scale-105'
                  : 'bg-white border-2 border-border-light text-text-muted hover:border-[#4a3a26] hover:text-[#4a3a26] hover:shadow-md'
              }`}
            >
              <span className="text-xl">⚙️</span>
              ADMIN
              {role === 'admin' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#4a3a26] rotate-45"></div>
              )}
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          {/* Account Identifier */}
          <div>
            <label className="block text-sm font-semibold text-text-dark mb-3 uppercase tracking-wider">
              ACCOUNT IDENTIFIER
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input w-full bg-blue-50 border border-blue-200"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-text-dark mb-3 uppercase tracking-wider">
              BIOMETRIC TOKEN / PASSWORD
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input w-full bg-blue-50 border border-blue-200 pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-text-muted hover:text-text-dark transition text-lg"
              >
                👁️
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-5 h-5 rounded border-border-light cursor-pointer"
            />
            <span className="text-sm text-text-muted font-medium">Remember me</span>
          </label>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full bg-[#4a3a26] hover:bg-[#3d2f1f] text-white font-bold text-lg py-3.5 uppercase tracking-wider rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            SIGN IN TO SANCTUARY →
          </button>
        </form>

        {/* Footer Links */}
        <div className="text-center space-y-4 mt-8">
          <p className="text-sm text-text-muted">
            Don't have an account? <a href="#" className="text-primary font-semibold hover:underline">Create Account</a>
          </p>
        </div>
      </div>
    </div>
  )
}
