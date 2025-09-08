import { Link } from 'react-router-dom'
import { Leaf, Heart, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-pakistan-green via-dark-moss-green to-pakistan-green text-cornsilk py-16 mt-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-earth-yellow rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-tigers-eye rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-earth-yellow rounded-full blur-lg opacity-50"></div>
                <Leaf className="h-10 w-10 text-earth-yellow relative z-10" />
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-earth-yellow to-tigers-eye bg-clip-text text-transparent">
                Ayurai
              </span>
            </div>
            <p className="text-lg text-cornsilk/90 mb-6 max-w-md leading-relaxed">
              Your personalized Ayurvedic lifestyle companion for holistic wellness and balanced living.
            </p>
            <div className="flex items-center space-x-2 text-earth-yellow">
              <Heart className="h-5 w-5" />
              <span className="text-sm">Made with love for your wellness journey</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-earth-yellow mb-6">Quick Links</h3>
            <div className="space-y-3">
              <Link to="/profile" className="block hover:text-earth-yellow transition-colors">
                Your Profile
              </Link>
              <Link to="/recommendations" className="block hover:text-earth-yellow transition-colors">
                Recommendations
              </Link>
              <Link to="/daily-tips" className="block hover:text-earth-yellow transition-colors">
                Daily Tips
              </Link>
              <Link to="/ai" className="block hover:text-earth-yellow transition-colors">
                AI Assistant
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-earth-yellow mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-earth-yellow" />
                <a 
                  href="mailto:ajaythakare500@gmail.com" 
                  className="hover:text-earth-yellow transition-colors"
                >
                  ajaythakare500@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-earth-yellow" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-earth-yellow" />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-earth-yellow/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-cornsilk/80">
                &copy; 2025 Ayurai. All rights reserved.
              </p>
            </div>
            <div className="flex space-x-8">
              <Link to="/feedback" className="hover:text-earth-yellow transition-colors font-medium">
                Feedback
              </Link>
              <Link to="/contact" className="hover:text-earth-yellow transition-colors font-medium">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
