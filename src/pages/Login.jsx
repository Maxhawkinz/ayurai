import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Phone, ArrowRight } from 'lucide-react'

const Login = () => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    otp: ''
  })
  const [loginMethod, setLoginMethod] = useState('email')
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSendOTP = (e) => {
    e.preventDefault()
    setStep(2)
  }

  const handleVerifyOTP = (e) => {
    e.preventDefault()
    if (formData.otp === '123456') {
      // Get user data from localStorage or create mock data
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      if (!user.name) {
        user.name = 'User'
        user.email = formData.email || formData.phone
        user.isAuthenticated = true
        localStorage.setItem('user', JSON.stringify(user))
      }
      navigate('/profile')
    } else {
      alert('Invalid OTP. Please try again.')
    }
  }

  return (
    <div className="min-h-screen py-16 bg-cornsilk">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-pakistan-green text-center mb-8">Sign In</h1>
            
            {step === 1 && (
              <div>
                <div className="flex space-x-2 mb-6">
                  <button
                    onClick={() => setLoginMethod('email')}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                      loginMethod === 'email'
                        ? 'bg-earth-yellow text-pakistan-green'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Email
                  </button>
                  <button
                    onClick={() => setLoginMethod('phone')}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                      loginMethod === 'phone'
                        ? 'bg-earth-yellow text-pakistan-green'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Phone
                  </button>
                </div>

                <form onSubmit={handleSendOTP} className="space-y-6">
                  {loginMethod === 'email' ? (
                    <div>
                      <label className="block text-sm font-medium text-pakistan-green mb-2">Email *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-yellow focus:border-transparent"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-pakistan-green mb-2">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-yellow focus:border-transparent"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-earth-yellow text-pakistan-green py-3 rounded-lg font-semibold hover:bg-tigers-eye transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Send OTP</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </form>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleVerifyOTP} className="space-y-6">
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-pakistan-green mb-2">Verify Your {loginMethod === 'email' ? 'Email' : 'Phone'}</h2>
                  <p className="text-gray-600 mb-6">
                    We've sent a 6-digit code to {loginMethod === 'email' ? formData.email : formData.phone}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-pakistan-green mb-2">Enter OTP *</label>
                  <input
                    type="text"
                    name="otp"
                    value={formData.otp}
                    onChange={handleInputChange}
                    required
                    maxLength="6"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-yellow focus:border-transparent text-center text-2xl tracking-widest"
                    placeholder="123456"
                  />
                  <p className="text-sm text-gray-500 mt-2 text-center">
                    Use code: <span className="font-mono font-bold text-earth-yellow">123456</span>
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-earth-yellow text-pakistan-green py-3 rounded-lg font-semibold hover:bg-tigers-eye transition-colors"
                >
                  Verify & Sign In
                </button>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full text-gray-600 py-2 hover:text-pakistan-green transition-colors"
                >
                  Back to Login
                </button>
              </form>
            )}

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Don't have an account?{' '}
                <Link to="/signup" className="text-earth-yellow hover:text-tigers-eye font-semibold">
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
