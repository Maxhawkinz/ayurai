import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Feedback from './pages/Feedback'
import AIInteraction from './pages/AIInteraction'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import UserProfile from './pages/UserProfile'
import Recommendations from './pages/Recommendations'
import DailyTips from './pages/DailyTips'
import DynamicAdaptation from './pages/DynamicAdaptation'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-cornsilk">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/ai" element={<AIInteraction />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/recommendations" element={<Recommendations />} />
            <Route path="/daily-tips" element={<DailyTips />} />
            <Route path="/adaptation" element={<DynamicAdaptation />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App