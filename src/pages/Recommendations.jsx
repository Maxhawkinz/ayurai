import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Utensils, Activity, Leaf, RefreshCw } from 'lucide-react'
import vataData from '../data/vata.json'
import pittaData from '../data/pitta.json'
import kaphaData from '../data/kapha.json'

const Recommendations = () => {
  const [userProfile, setUserProfile] = useState(null)
  const [doshaType, setDoshaType] = useState('vata')
  const [recommendations, setRecommendations] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const profile = JSON.parse(localStorage.getItem('userProfile') || '{}')
    if (!profile.age) {
      navigate('/profile')
      return
    }
    setUserProfile(profile)
    determineDoshaType(profile)
  }, [navigate])

  const determineDoshaType = (profile) => {
    // Simple dosha determination based on profile
    let vataScore = 0
    let pittaScore = 0
    let kaphaScore = 0

    // Age factor
    const age = parseInt(profile.age)
    if (age < 30) vataScore += 2
    else if (age < 50) pittaScore += 2
    else kaphaScore += 2

    // Goals factor
    if (profile.goals.includes('stress_relief')) vataScore += 1
    if (profile.goals.includes('energy_boost')) pittaScore += 1
    if (profile.goals.includes('weight_loss')) kaphaScore += 1

    // Habits factor
    if (profile.habits.includes('early_riser')) kaphaScore += 1
    if (profile.habits.includes('late_sleeper')) vataScore += 1
    if (profile.habits.includes('regular_exercise')) pittaScore += 1

    // Environment factor
    if (profile.environment.stress === 'high') vataScore += 2
    if (profile.environment.climate === 'tropical') pittaScore += 1
    if (profile.environment.climate === 'cold') kaphaScore += 1

    // Determine dominant dosha
    if (vataScore >= pittaScore && vataScore >= kaphaScore) {
      setDoshaType('vata')
    } else if (pittaScore >= kaphaScore) {
      setDoshaType('pitta')
    } else {
      setDoshaType('kapha')
    }
  }

  useEffect(() => {
    if (doshaType) {
      const doshaData = {
        vata: vataData,
        pitta: pittaData,
        kapha: kaphaData
      }
      setRecommendations(doshaData[doshaType])
    }
  }, [doshaType])

  const getDoshaColor = (dosha) => {
    const colors = {
      vata: 'text-blue-600',
      pitta: 'text-red-600',
      kapha: 'text-green-600'
    }
    return colors[dosha] || 'text-gray-600'
  }

  const getDoshaDescription = (dosha) => {
    const descriptions = {
      vata: 'Air & Space - Creative, energetic, but can be anxious',
      pitta: 'Fire & Water - Intelligent, focused, but can be intense',
      kapha: 'Earth & Water - Calm, stable, but can be sluggish'
    }
    return descriptions[dosha] || ''
  }

  if (!userProfile || !recommendations) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cornsilk">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-earth-yellow mx-auto mb-4" />
          <p className="text-pakistan-green">Loading your recommendations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-16 bg-cornsilk">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-pakistan-green text-center mb-8">Your Personalized Recommendations</h1>
          
          {/* Dosha Type */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-pakistan-green mb-2">
                Your Dosha Type: <span className={`capitalize ${getDoshaColor(doshaType)}`}>{doshaType}</span>
              </h2>
              <p className="text-gray-600">{getDoshaDescription(doshaType)}</p>
            </div>
          </div>

          {/* Recommendations Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Food Recommendations */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Utensils className="h-6 w-6 text-earth-yellow" />
                <h3 className="text-xl font-semibold text-pakistan-green">Food & Nutrition</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-pakistan-green mb-2">Recommended Foods</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {recommendations.food.recommended.map((item, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-pakistan-green mb-2">Foods to Avoid</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {recommendations.food.avoid.map((item, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-red-500">✗</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Exercise Recommendations */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Activity className="h-6 w-6 text-earth-yellow" />
                <h3 className="text-xl font-semibold text-pakistan-green">Exercise & Movement</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-pakistan-green mb-2">Recommended Activities</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {recommendations.exercise.activities.map((item, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-pakistan-green mb-2">Best Time</h4>
                  <p className="text-sm text-gray-600">{recommendations.exercise.bestTime}</p>
                </div>
              </div>
            </div>

            {/* Lifestyle Recommendations */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Leaf className="h-6 w-6 text-earth-yellow" />
                <h3 className="text-xl font-semibold text-pakistan-green">Lifestyle & Habits</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-pakistan-green mb-2">Daily Routine</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {recommendations.lifestyle.dailyRoutine.map((item, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-pakistan-green mb-2">Self-Care Tips</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {recommendations.lifestyle.selfCare.map((item, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4 mt-8">
            <button
              onClick={() => navigate('/adaptation')}
              className="bg-earth-yellow text-pakistan-green px-6 py-3 rounded-lg font-semibold hover:bg-tigers-eye transition-colors"
            >
              Update Profile
            </button>
            <button
              onClick={() => navigate('/daily-tips')}
              className="bg-pakistan-green text-cornsilk px-6 py-3 rounded-lg font-semibold hover:bg-dark-moss-green transition-colors"
            >
              Daily Tips
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Recommendations
