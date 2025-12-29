import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Video,
  Mic,
  Pause,
  SkipForward,
  Settings,
  Repeat,
  ArrowRight,
  X,
  CheckCircle2,
} from 'lucide-react'

const InterviewRoom = () => {
  const navigate = useNavigate()
  const [currentQuestion, setCurrentQuestion] = useState(1)
  const [totalQuestions] = useState(8)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [showPermissionModal, setShowPermissionModal] = useState(true)
  const [micLevel, setMicLevel] = useState(0)

  const questions = [
    {
      id: 1,
      text: 'Tell me about yourself and your background.',
      type: 'Behavioral',
    },
    {
      id: 2,
      text: 'What interests you most about this role?',
      type: 'Motivational',
    },
    {
      id: 3,
      text: 'Describe a challenging project you worked on.',
      type: 'Technical',
    },
  ]

  const currentQ = questions[Math.min(currentQuestion - 1, questions.length - 1)]

  useEffect(() => {
    if (isRecording && !isPaused) {
      const timer = setInterval(() => {
        setTimeElapsed((prev) => prev + 1)
        // Simulate mic level
        setMicLevel(Math.random() * 100)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [isRecording, isPaused])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleNext = () => {
    if (currentQuestion < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1)
      setTimeElapsed(0)
    } else {
      navigate('/feedback')
    }
  }

  const handleStart = () => {
    setShowPermissionModal(false)
    setIsRecording(true)
  }

  const progress = (currentQuestion / totalQuestions) * 100

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <AnimatePresence>
        {showPermissionModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card rounded-2xl p-8 max-w-md w-full"
            >
              <div className="text-center mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-coral to-peach flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🎥</span>
                </div>
                <h2 className="text-2xl font-bold text-warm-gray dark:text-warm-white-text mb-2">
                  Camera & Microphone Access
                </h2>
                <p className="text-warm-gray/70 dark:text-warm-white-text/70">
                  We need access to your camera and microphone to conduct the interview. Your video
                  is only used for analysis and is never stored.
                </p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3 p-3 rounded-lg glass">
                  <Video className="w-5 h-5 text-coral" />
                  <span className="text-warm-gray dark:text-warm-white-text">Camera access</span>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg glass">
                  <Mic className="w-5 h-5 text-coral" />
                  <span className="text-warm-gray dark:text-warm-white-text">Microphone access</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleStart}
                  className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-coral to-peach text-white font-semibold"
                >
                  Allow & Start
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowPermissionModal(false)
                    setIsRecording(true)
                  }}
                  className="flex-1 px-6 py-3 rounded-xl glass-card border border-white/20 dark:border-white/10 text-warm-gray dark:text-warm-white-text font-semibold"
                >
                  Text Only Mode
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-6 h-[calc(100vh-8rem)]">
          {/* Left Panel - Question (60%) */}
          <div className="lg:col-span-3 flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card rounded-2xl p-8 flex-1 flex flex-col"
            >
              {/* Question Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="px-4 py-2 rounded-full bg-coral/10 dark:bg-coral/20 text-coral font-semibold">
                    Question {currentQuestion} of {totalQuestions}
                  </div>
                  <div className="px-4 py-2 rounded-full glass text-warm-gray dark:text-warm-white-text text-sm font-medium">
                    {currentQ.type}
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg glass hover:bg-white/20 dark:hover:bg-white/10"
                  title="Repeat Question"
                >
                  <Repeat className="w-5 h-5 text-warm-gray dark:text-warm-white-text" />
                </motion.button>
              </div>

              {/* Timer */}
              <div className="mb-8">
                <div className="flex items-center justify-center mb-4">
                  <div className="relative w-32 h-32">
                    <svg className="transform -rotate-90 w-32 h-32">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-warm-gray/10 dark:text-warm-white-text/10"
                      />
                      <motion.circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 56}`}
                        strokeDashoffset={`${2 * Math.PI * 56 * (1 - timeElapsed / 300)}`}
                        strokeLinecap="round"
                        initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 56 * (1 - timeElapsed / 300) }}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#FF6B6B" />
                          <stop offset="100%" stopColor="#FFA94D" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-warm-gray dark:text-warm-white-text">
                        {formatTime(timeElapsed)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Question Text */}
              <div className="flex-1 flex items-center">
                <motion.h2
                  key={currentQuestion}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-3xl md:text-4xl font-bold text-warm-gray dark:text-warm-white-text leading-relaxed"
                >
                  {currentQ.text}
                </motion.h2>
              </div>
            </motion.div>
          </div>

          {/* Right Panel - Video & Controls (40%) */}
          <div className="lg:col-span-2 flex flex-col space-y-6">
            {/* Video Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card rounded-2xl p-6 flex-1 flex flex-col"
            >
              <div className="relative flex-1 rounded-xl overflow-hidden bg-warm-gray/10 dark:bg-white/10 mb-4">
                {/* Video placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Video className="w-16 h-16 text-warm-gray/30 dark:text-warm-white-text/30 mx-auto mb-2" />
                    <p className="text-warm-gray/50 dark:text-warm-white-text/50">
                      Video Preview
                    </p>
                  </div>
                </div>

                {/* Recording Indicator */}
                {isRecording && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute top-4 left-4 flex items-center space-x-2 px-4 py-2 rounded-full glass-card"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="w-3 h-3 rounded-full bg-red-500"
                    />
                    <span className="text-sm font-semibold text-warm-gray dark:text-warm-white-text">
                      Recording
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Mic Level Visualizer */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 mb-2">
                  <Mic className="w-4 h-4 text-coral" />
                  <span className="text-sm text-warm-gray dark:text-warm-white-text">
                    Microphone Level
                  </span>
                </div>
                <div className="flex items-end space-x-1 h-12">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-coral via-peach to-amber rounded-t"
                      animate={{
                        height: `${(micLevel / 100) * 48 * Math.random()}px`,
                      }}
                      transition={{ duration: 0.1 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Text Input (Optional) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-2xl p-4"
            >
              <textarea
                placeholder="Type your answer here (optional)..."
                className="w-full h-32 bg-transparent border border-white/20 dark:border-white/10 rounded-xl p-4 text-warm-gray dark:text-warm-white-text placeholder-warm-gray/40 dark:placeholder-warm-white-text/40 focus:outline-none focus:ring-2 focus:ring-coral resize-none"
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom Control Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-4 mt-6"
        >
          <div className="flex items-center justify-between">
            {/* Progress Dots */}
            <div className="flex items-center space-x-2">
              {[...Array(totalQuestions)].map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full transition-all ${
                    i < currentQuestion
                      ? 'bg-coral'
                      : i === currentQuestion - 1
                      ? 'bg-coral ring-2 ring-coral/50'
                      : 'bg-warm-gray/20 dark:bg-white/20'
                  }`}
                />
              ))}
            </div>

            {/* Control Buttons */}
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsPaused(!isPaused)}
                className="p-3 rounded-xl glass hover:bg-white/20 dark:hover:bg-white/10"
              >
                <Pause className="w-5 h-5 text-warm-gray dark:text-warm-white-text" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 rounded-xl glass hover:bg-white/20 dark:hover:bg-white/10"
              >
                <SkipForward className="w-5 h-5 text-warm-gray dark:text-warm-white-text" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 rounded-xl glass hover:bg-white/20 dark:hover:bg-white/10"
              >
                <Settings className="w-5 h-5 text-warm-gray dark:text-warm-white-text" />
              </motion.button>
            </div>

            {/* Next Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-coral to-peach text-white font-semibold flex items-center space-x-2 shadow-lg hover:shadow-xl transition-shadow"
            >
              <span>{currentQuestion === totalQuestions ? 'Finish' : 'Next Question'}</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default InterviewRoom

