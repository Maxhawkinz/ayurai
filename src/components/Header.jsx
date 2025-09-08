import { Link } from 'react-router-dom'
import { Leaf, Menu, X, Sparkles } from 'lucide-react'
import { useState } from 'react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-gradient-to-r from-pakistan-green via-dark-moss-green to-pakistan-green text-cornsilk shadow-2xl relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-earth-yellow rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-tigers-eye rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 py-6 relative z-10">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-earth-yellow rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <Leaf className="h-10 w-10 text-earth-yellow relative z-10 group-hover:scale-110 transition-transform" />
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-earth-yellow to-tigers-eye bg-clip-text text-transparent">
              Ayurai
            </span>
          </Link>
          
          <nav className="hidden lg:flex space-x-8">
            <Link to="/" className="hover:text-earth-yellow transition-colors font-medium relative group">
              Home
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-earth-yellow group-hover:w-full transition-all duration-300"></div>
            </Link>
            <Link to="/profile" className="hover:text-earth-yellow transition-colors font-medium relative group">
              Profile
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-earth-yellow group-hover:w-full transition-all duration-300"></div>
            </Link>
            <Link to="/recommendations" className="hover:text-earth-yellow transition-colors font-medium relative group">
              Dashboard
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-earth-yellow group-hover:w-full transition-all duration-300"></div>
            </Link>
            <Link to="/ai" className="hover:text-earth-yellow transition-colors font-medium relative group flex items-center space-x-1">
              <Sparkles className="h-4 w-4" />
              <span>AI</span>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-earth-yellow group-hover:w-full transition-all duration-300"></div>
            </Link>
            <Link to="/feedback" className="hover:text-earth-yellow transition-colors font-medium relative group">
              Feedback
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-earth-yellow group-hover:w-full transition-all duration-300"></div>
            </Link>
            <Link to="/contact" className="hover:text-earth-yellow transition-colors font-medium relative group">
              Contact
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-earth-yellow group-hover:w-full transition-all duration-300"></div>
            </Link>
          </nav>

          <div className="flex space-x-4">
            <Link 
              to="/login" 
              className="bg-gradient-to-r from-earth-yellow to-tigers-eye text-pakistan-green px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-earth-yellow/25 transition-all duration-300 transform hover:scale-105 font-semibold"
            >
              Login
            </Link>
            <Link 
              to="/signup" 
              className="border-2 border-earth-yellow text-earth-yellow px-6 py-3 rounded-xl hover:bg-earth-yellow hover:text-pakistan-green transition-all duration-300 transform hover:scale-105 font-semibold"
            >
              Sign Up
            </Link>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-earth-yellow hover:bg-earth-yellow/10 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-6 pb-4 border-t border-earth-yellow/20">
            <nav className="flex flex-col space-y-4 pt-4">
              <Link to="/" className="hover:text-earth-yellow transition-colors font-medium py-2">Home</Link>
              <Link to="/profile" className="hover:text-earth-yellow transition-colors font-medium py-2">Profile</Link>
              <Link to="/recommendations" className="hover:text-earth-yellow transition-colors font-medium py-2">Dashboard</Link>
              <Link to="/ai" className="hover:text-earth-yellow transition-colors font-medium py-2 flex items-center space-x-2">
                <Sparkles className="h-4 w-4" />
                <span>AI Assistant</span>
              </Link>
              <Link to="/feedback" className="hover:text-earth-yellow transition-colors font-medium py-2">Feedback</Link>
              <Link to="/contact" className="hover:text-earth-yellow transition-colors font-medium py-2">Contact</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
