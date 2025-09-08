import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    feedback: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Store feedback in localStorage
    const feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]')
    const newFeedback = {
      ...formData,
      id: Date.now(),
      timestamp: new Date().toISOString()
    }
    feedbacks.push(newFeedback)
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks))
    
    setSubmitted(true)
    setFormData({ name: '', email: '', feedback: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (submitted) {
    return (
      <div className="min-h-screen py-16 bg-cornsilk flex items-center justify-center">
        <div className="bg-white rounded-xl p-8 shadow-lg text-center max-w-md mx-auto">
          <CheckCircle className="h-16 w-16 text-earth-yellow mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-pakistan-green mb-4">Thank you for your feedback!</h2>
          <p className="text-gray-600 mb-6">We appreciate you taking the time to share your thoughts with us.</p>
          <button 
            onClick={() => setSubmitted(false)}
            className="bg-earth-yellow text-pakistan-green px-6 py-2 rounded-lg font-semibold hover:bg-tigers-eye transition-colors"
          >
            Submit Another Feedback
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-16 bg-cornsilk">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-pakistan-green text-center mb-12">Share Your Feedback</h1>
          
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-pakistan-green mb-2">Name *</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-yellow focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-pakistan-green mb-2">Email *</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-yellow focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-pakistan-green mb-2">Feedback *</label>
                <textarea 
                  name="feedback"
                  value={formData.feedback}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-yellow focus:border-transparent"
                  placeholder="Tell us about your experience with Ayurai..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-earth-yellow text-pakistan-green py-3 rounded-lg font-semibold hover:bg-tigers-eye transition-colors"
              >
                Submit Feedback
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Feedback
