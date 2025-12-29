import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import UploadPage from './pages/UploadPage'
import SetupPage from './pages/SetupPage'
import LoadingPage from './pages/LoadingPage'
import InterviewRoom from './pages/InterviewRoom'
import FeedbackPage from './pages/FeedbackPage'
import DashboardPage from './pages/DashboardPage'

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-cream dark:bg-charcoal transition-colors duration-300">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/setup" element={<SetupPage />} />
            <Route path="/loading" element={<LoadingPage />} />
            <Route path="/interview" element={<InterviewRoom />} />
            <Route path="/feedback" element={<FeedbackPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App

