import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Leaf, Quote, Sparkles, Heart, Brain, Zap, ArrowRight, Star } from 'lucide-react'

const Home = () => {
  const [currentQuote, setCurrentQuote] = useState(0)
  
  const quotes = [
    {
      text: "The body is the temple of the soul. Keep it pure and clean for the soul to reside in.",
      author: "B.K.S. Iyengar"
    },
    {
      text: "Health is not just the absence of disease. It's a state of complete physical, mental, and social well-being.",
      author: "Ayurvedic Wisdom"
    },
    {
      text: "Let food be thy medicine and medicine be thy food.",
      author: "Hippocrates"
    },
    {
      text: "The mind is everything. What you think you become.",
      author: "Buddha"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-cornsilk via-white to-cornsilk">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pakistan-green via-dark-moss-green to-pakistan-green text-cornsilk py-32">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-earth-yellow rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-tigers-eye rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-earth-yellow rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-earth-yellow rounded-full blur-xl opacity-50"></div>
              <Leaf className="h-20 w-20 text-earth-yellow relative z-10 animate-pulse" />
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-earth-yellow via-tigers-eye to-earth-yellow bg-clip-text text-transparent">
            Ayurai
          </h1>
          <p className="text-2xl md:text-3xl mb-12 max-w-4xl mx-auto leading-relaxed">
            Your personalized Ayurvedic lifestyle companion for 
            <span className="text-earth-yellow font-semibold"> holistic wellness</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link 
              to="/signup"
              className="group bg-gradient-to-r from-earth-yellow to-tigers-eye text-pakistan-green px-10 py-5 rounded-2xl text-xl font-bold hover:shadow-2xl hover:shadow-earth-yellow/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-3"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/ai"
              className="group border-2 border-earth-yellow text-earth-yellow px-10 py-5 rounded-2xl text-xl font-semibold hover:bg-earth-yellow hover:text-pakistan-green transition-all duration-300 transform hover:scale-105 flex items-center space-x-3"
            >
              <Sparkles className="h-6 w-6" />
              <span>Try AI Assistant</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quotes Section */}
      <section className="py-24 bg-gradient-to-r from-cornsilk to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center">
            <div className="flex justify-center mb-12">
              <div className="relative">
                <Quote className="h-16 w-16 text-dark-moss-green" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-earth-yellow rounded-full flex items-center justify-center">
                  <Star className="h-3 w-3 text-pakistan-green" />
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-white to-cornsilk rounded-3xl shadow-2xl p-12 border border-earth-yellow/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-earth-yellow via-tigers-eye to-earth-yellow"></div>
              <p className="text-3xl md:text-4xl quote-text text-pakistan-green mb-8 leading-relaxed">
                "{quotes[currentQuote].text}"
              </p>
              <p className="text-xl text-tigers-eye font-semibold">
                — {quotes[currentQuote].author}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-br from-white via-cornsilk to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-pakistan-green mb-6">
              Why Choose <span className="text-tigers-eye">Ayurai</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the power of personalized Ayurvedic wellness with cutting-edge technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-white to-cornsilk shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-earth-yellow/10">
              <div className="relative mb-6">
                <div className="bg-gradient-to-r from-earth-yellow to-tigers-eye w-20 h-20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Heart className="h-10 w-10 text-pakistan-green" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-tigers-eye rounded-full flex items-center justify-center">
                  <Sparkles className="h-3 w-3 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-pakistan-green mb-4">Personalized Recommendations</h3>
              <p className="text-gray-600 leading-relaxed">Get customized Ayurvedic advice based on your unique constitution, lifestyle, and wellness goals</p>
            </div>
            
            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-white to-cornsilk shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-earth-yellow/10">
              <div className="relative mb-6">
                <div className="bg-gradient-to-r from-tigers-eye to-earth-yellow w-20 h-20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Brain className="h-10 w-10 text-pakistan-green" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-earth-yellow rounded-full flex items-center justify-center">
                  <Zap className="h-3 w-3 text-pakistan-green" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-pakistan-green mb-4">AI-Powered Insights</h3>
              <p className="text-gray-600 leading-relaxed">Leverage advanced artificial intelligence for deeper understanding of your wellness journey</p>
            </div>
            
            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-white to-cornsilk shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-earth-yellow/10">
              <div className="relative mb-6">
                <div className="bg-gradient-to-r from-earth-yellow to-tigers-eye w-20 h-20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Leaf className="h-10 w-10 text-pakistan-green" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-tigers-eye rounded-full flex items-center justify-center">
                  <Star className="h-3 w-3 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-pakistan-green mb-4">Daily Guidance</h3>
              <p className="text-gray-600 leading-relaxed">Receive fresh daily tips and recommendations to maintain your optimal health and balance</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-pakistan-green via-dark-moss-green to-pakistan-green">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-cornsilk mb-8">
            Ready to Transform Your Wellness?
          </h2>
          <p className="text-xl text-cornsilk/90 mb-12 max-w-3xl mx-auto">
            Join thousands of people who have discovered their path to holistic health with Ayurai
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              to="/signup"
              className="bg-gradient-to-r from-earth-yellow to-tigers-eye text-pakistan-green px-12 py-6 rounded-2xl text-xl font-bold hover:shadow-2xl hover:shadow-earth-yellow/25 transition-all duration-300 transform hover:scale-105"
            >
              Get Started Free
            </Link>
            <Link 
              to="/daily-tips"
              className="border-2 border-earth-yellow text-earth-yellow px-12 py-6 rounded-2xl text-xl font-semibold hover:bg-earth-yellow hover:text-pakistan-green transition-all duration-300 transform hover:scale-105"
            >
              Explore Daily Tips
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home


