import { useState, useEffect } from 'react'
import { Calendar, RefreshCw, Lightbulb } from 'lucide-react'
import dailyTipsData from '../data/dailyTips.json'

const DailyTips = () => {
  const [currentTip, setCurrentTip] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDailyTip()
  }, [])

  const loadDailyTip = () => {
    setLoading(true)
    // Simulate loading delay
    setTimeout(() => {
      const today = new Date().toDateString()
      const storedTip = localStorage.getItem('dailyTip')
      const storedDate = localStorage.getItem('dailyTipDate')
      
      if (storedDate === today && storedTip) {
        setCurrentTip(JSON.parse(storedTip))
      } else {
        // Get a random tip for today
        const randomIndex = Math.floor(Math.random() * dailyTipsData.tips.length)
        const tip = dailyTipsData.tips[randomIndex]
        setCurrentTip(tip)
        localStorage.setItem('dailyTip', JSON.stringify(tip))
        localStorage.setItem('dailyTipDate', today)
      }
      setLoading(false)
    }, 1000)
  }

  const getNewTip = () => {
    const randomIndex = Math.floor(Math.random() * dailyTipsData.tips.length)
    const tip = dailyTipsData.tips[randomIndex]
    setCurrentTip(tip)
    localStorage.setItem('dailyTip', JSON.stringify(tip))
    localStorage.setItem('dailyTipDate', new Date().toDateString())
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cornsilk">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-earth-yellow mx-auto mb-4" />
          <p className="text-pakistan-green">Loading your daily tip...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-16 bg-cornsilk">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Calendar className="h-8 w-8 text-earth-yellow" />
              <h1 className="text-4xl font-bold text-pakistan-green">Daily Ayurvedic Tip</h1>
            </div>
            <p className="text-xl text-gray-600">Your personalized wellness guidance for today</p>
          </div>

          {currentTip && (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              {/* Tip Header */}
              <div className="bg-gradient-to-r from-pakistan-green to-dark-moss-green text-cornsilk p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Lightbulb className="h-6 w-6 text-earth-yellow" />
                    <div>
                      <h2 className="text-2xl font-semibold">{currentTip.title}</h2>
                      <p className="text-sm opacity-90">{currentTip.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-90">Today's Tip</p>
                    <p className="text-lg font-semibold">{new Date().toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              {/* Tip Content */}
              <div className="p-8">
                <div className="prose max-w-none">
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    {currentTip.description}
                  </p>
                  
                  {currentTip.benefits && (
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-pakistan-green mb-3">Benefits</h3>
                      <ul className="space-y-2">
                        {currentTip.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <span className="text-green-500 mt-1">✓</span>
                            <span className="text-gray-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {currentTip.howTo && (
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-pakistan-green mb-3">How to Practice</h3>
                      <ol className="space-y-2">
                        {currentTip.howTo.map((step, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <span className="bg-earth-yellow text-pakistan-green rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                              {index + 1}
                            </span>
                            <span className="text-gray-700">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {currentTip.timing && (
                    <div className="bg-cornsilk rounded-lg p-4">
                      <h4 className="font-semibold text-pakistan-green mb-2">Best Time to Practice</h4>
                      <p className="text-gray-700">{currentTip.timing}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="bg-gray-50 px-8 py-6 flex justify-between items-center">
                <button
                  onClick={getNewTip}
                  className="bg-earth-yellow text-pakistan-green px-6 py-2 rounded-lg font-semibold hover:bg-tigers-eye transition-colors flex items-center space-x-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Get Another Tip</span>
                </button>
                
                <div className="text-sm text-gray-600">
                  <p>Tip #{currentTip.id} • {currentTip.difficulty} Level</p>
                </div>
              </div>
            </div>
          )}

          {/* Additional Resources */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="bg-earth-yellow w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-6 w-6 text-pakistan-green" />
              </div>
              <h3 className="text-lg font-semibold text-pakistan-green mb-2">Daily Routine</h3>
              <p className="text-gray-600 text-sm">Follow a consistent daily routine for better health</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="bg-earth-yellow w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="h-6 w-6 text-pakistan-green" />
              </div>
              <h3 className="text-lg font-semibold text-pakistan-green mb-2">Personalized Tips</h3>
              <p className="text-gray-600 text-sm">Get tips based on your unique profile</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="bg-earth-yellow w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <RefreshCw className="h-6 w-6 text-pakistan-green" />
              </div>
              <h3 className="text-lg font-semibold text-pakistan-green mb-2">Fresh Content</h3>
              <p className="text-gray-600 text-sm">New tips every day to keep you motivated</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DailyTips
