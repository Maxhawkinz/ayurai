import { useState } from 'react'
import { Send, Bot, User } from 'lucide-react'

const AIInteraction = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      text: "Hello! I'm your Ayurvedic wellness assistant. How can I help you today?",
      timestamp: new Date()
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Mock Ayurvedic responses
  const mockResponses = [
    "Based on Ayurvedic principles, I recommend focusing on your daily routine (dinacharya) for better health.",
    "Your dosha type seems to be showing signs of imbalance. Let's work on restoring harmony through proper diet and lifestyle.",
    "According to Ayurveda, the key to wellness lies in balancing the three doshas: Vata, Pitta, and Kapha.",
    "I suggest incorporating more warming spices like ginger and turmeric into your diet for better digestion.",
    "Meditation and pranayama (breathing exercises) can help calm your mind and balance your energy.",
    "Consider following a seasonal routine that aligns with nature's cycles for optimal health.",
    "Your sleep pattern is crucial for dosha balance. Try to maintain consistent sleep and wake times.",
    "Ayurvedic herbs like ashwagandha and brahmi can support your mental clarity and stress management."
  ]

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!inputText.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputText,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsLoading(true)

    // Simulate AI response delay
    setTimeout(() => {
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)]
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        text: randomResponse,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiMessage])
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen py-16 bg-cornsilk">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-pakistan-green text-center mb-8">AI Wellness Assistant</h1>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Chat Header */}
            <div className="bg-pakistan-green text-cornsilk p-4">
              <div className="flex items-center space-x-3">
                <Bot className="h-6 w-6 text-earth-yellow" />
                <div>
                  <h2 className="font-semibold">Ayurvedic AI Assistant</h2>
                  <p className="text-sm opacity-90">Ask me anything about your wellness journey</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-96 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.type === 'user'
                        ? 'bg-earth-yellow text-pakistan-green'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {message.type === 'ai' && <Bot className="h-4 w-4 mt-1 text-earth-yellow" />}
                      {message.type === 'user' && <User className="h-4 w-4 mt-1" />}
                      <p className="text-sm">{message.text}</p>
                    </div>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 max-w-xs px-4 py-2 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Bot className="h-4 w-4 text-earth-yellow" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-4 border-t">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask about your wellness..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-yellow focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-earth-yellow text-pakistan-green px-4 py-2 rounded-lg hover:bg-tigers-eye transition-colors disabled:opacity-50"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIInteraction
