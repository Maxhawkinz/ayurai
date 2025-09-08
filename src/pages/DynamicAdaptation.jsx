import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Save, RefreshCw, Target, Bed, Globe } from 'lucide-react'

const DynamicAdaptation = () => {
  const [formData, setFormData] = useState({
    goals: [],
    habits: [],
    environment: {
      climate: '',
      pollution: '',
      stress: ''
    },
    currentChallenges: []
  })
  const [userProfile, setUserProfile] = useState(null)
  const [isUpdating, setIsUpdating] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const profile = JSON.parse(localStorage.getItem('userProfile') || '{}')
    if (!profile.age) {
      navigate('/profile')
      return
    }
    setUserProfile(profile)
    setFormData({
      goals: profile.goals || [],
      habits: profile.habits || [],
      environment: profile.environment || { climate: '', pollution: '', stress: '' },
      currentChallenges: []
    })
  }, [navigate])

  const goals = [
    { id: 'weight_loss', label: 'Weight Loss', icon: '🏃' },
    { id: 'stress_relief', label: 'Stress Relief', icon: '🧘' },
    { id: 'better_sleep', label: 'Better Sleep', icon: '🛌' },
    { id: 'digestive_health', label: 'Digestive Health', icon: '🍃' },
    { id: 'energy_boost', label: 'Energy Boost', icon: '⚡' },
    { id: 'mental_clarity', label: 'Mental Clarity', icon: '🧠' }
  ]

  const habits = [
    { id: 'early_riser', label: 'Early Riser (5-6 AM)', icon: '🌅' },
    { id: 'late_sleeper', label: 'Late Sleeper (11+ PM)', icon: '🌙' },
    { id: 'regular_exercise', label: 'Regular Exercise', icon: '💪' },
    { id: 'meditation', label: 'Meditation Practice', icon: '🧘' },
    { id: 'healthy_diet', label: 'Healthy Diet', icon: '🥗' },
    { id: 'screen_time', label: 'High Screen Time', icon: '📱' }
  ]

  const challenges = [
    { id: 'work_stress', label: 'Work Stress', icon: '💼' },
    { id: 'sleep_issues', label: 'Sleep Problems', icon: '😴' },
    { id: 'digestive_issues', label: 'Digestive Issues', icon: '🤢' },
    { id: 'low_energy', label: 'Low Energy', icon: '😴' },
    { id: 'anxiety', label: 'Anxiety', icon: '😰' },
    { id: 'seasonal_changes', label: 'Seasonal Changes', icon: '🍂' }
  ]

  const handleGoalChange = (goalId) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goalId)
        ? prev.goals.filter(id => id !== goalId)
        : [...prev.goals, goalId]
    }))
  }

  const handleHabitChange = (habitId) => {
    setFormData(prev => ({
      ...prev,
      habits: prev.habits.includes(habitId)
        ? prev.habits.filter(id => id !== habitId)
        : [...prev.habits, habitId]
    }))
  }

  const handleChallengeChange = (challengeId) => {
    setFormData(prev => ({
      ...prev,
      currentChallenges: prev.currentChallenges.includes(challengeId)
        ? prev.currentChallenges.filter(id => id !== challengeId)
        : [...prev.currentChallenges, challengeId]
    }))
  }

  const handleEnvironmentChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      environment: {
        ...prev.environment,
        [field]: value
      }
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsUpdating(true)
    
    // Simulate update delay
    setTimeout(() => {
      // Update localStorage with new data
      const updatedProfile = {
        ...userProfile,
        ...formData,
        lastUpdated: new Date().toISOString()
      }
      localStorage.setItem('userProfile', JSON.stringify(updatedProfile))
      
      setIsUpdating(false)
      navigate('/recommendations')
    }, 1500)
  }

  if (!userProfile) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen py-16 bg-cornsilk">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-pakistan-green text-center mb-12">Update Your Profile</h1>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-pakistan-green mb-2">Adapt Your Wellness Journey</h2>
              <p className="text-gray-600">Update your goals, habits, and environment to get fresh recommendations tailored to your current needs.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Current Challenges */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Target className="h-5 w-5 text-earth-yellow" />
                  <label className="text-lg font-medium text-pakistan-green">What challenges are you facing right now?</label>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {challenges.map(challenge => (
                    <label key={challenge.id} className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-cornsilk">
                      <input
                        type="checkbox"
                        checked={formData.currentChallenges.includes(challenge.id)}
                        onChange={() => handleChallengeChange(challenge.id)}
                        className="w-4 h-4 text-earth-yellow focus:ring-earth-yellow"
                      />
                      <span className="text-2xl">{challenge.icon}</span>
                      <span className="text-sm font-medium">{challenge.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Goals */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Target className="h-5 w-5 text-earth-yellow" />
                  <label className="text-lg font-medium text-pakistan-green">Update your wellness goals</label>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {goals.map(goal => (
                    <label key={goal.id} className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-cornsilk">
                      <input
                        type="checkbox"
                        checked={formData.goals.includes(goal.id)}
                        onChange={() => handleGoalChange(goal.id)}
                        className="w-4 h-4 text-earth-yellow focus:ring-earth-yellow"
                      />
                      <span className="text-2xl">{goal.icon}</span>
                      <span className="text-sm font-medium">{goal.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Habits */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Bed className="h-5 w-5 text-earth-yellow" />
                  <label className="text-lg font-medium text-pakistan-green">Update your current habits</label>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {habits.map(habit => (
                    <label key={habit.id} className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-cornsilk">
                      <input
                        type="checkbox"
                        checked={formData.habits.includes(habit.id)}
                        onChange={() => handleHabitChange(habit.id)}
                        className="w-4 h-4 text-earth-yellow focus:ring-earth-yellow"
                      />
                      <span className="text-2xl">{habit.icon}</span>
                      <span className="text-sm font-medium">{habit.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Environment */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Globe className="h-5 w-5 text-earth-yellow" />
                  <label className="text-lg font-medium text-pakistan-green">Update your environment</label>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-pakistan-green mb-2">Climate</label>
                    <select
                      value={formData.environment.climate}
                      onChange={(e) => handleEnvironmentChange('climate', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-yellow focus:border-transparent"
                    >
                      <option value="">Select climate</option>
                      <option value="tropical">Tropical</option>
                      <option value="temperate">Temperate</option>
                      <option value="cold">Cold</option>
                      <option value="dry">Dry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-pakistan-green mb-2">Pollution Level</label>
                    <select
                      value={formData.environment.pollution}
                      onChange={(e) => handleEnvironmentChange('pollution', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-yellow focus:border-transparent"
                    >
                      <option value="">Select level</option>
                      <option value="low">Low</option>
                      <option value="moderate">Moderate</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-pakistan-green mb-2">Stress Level</label>
                    <select
                      value={formData.environment.stress}
                      onChange={(e) => handleEnvironmentChange('stress', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-yellow focus:border-transparent"
                    >
                      <option value="">Select level</option>
                      <option value="low">Low</option>
                      <option value="moderate">Moderate</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isUpdating}
                className="w-full bg-earth-yellow text-pakistan-green py-4 rounded-lg font-semibold hover:bg-tigers-eye transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isUpdating ? (
                  <>
                    <RefreshCw className="h-5 w-5 animate-spin" />
                    <span>Updating Recommendations...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-5 w-5" />
                    <span>Update Profile & Get New Recommendations</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DynamicAdaptation
