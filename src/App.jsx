import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import OnboardingScreen from './OnboardingScreen.jsx'
import ChaosDumpScreen from './ChaosDumpScreen.jsx'
import Dashboard from './Dashboard.jsx'
import LandingPage from './LandingPage.jsx'
import FlowchartPage from './FlowchartPage.jsx'
import { parseAndPrioritizeTasks, loadFromStorage, saveToStorage } from './utils.js'

const STATES = { LANDING: 'landing', ONBOARDING: 'onboarding', DUMP: 'dump', DASHBOARD: 'dashboard', FLOWCHART: 'flowchart' }

export default function App() {
  const [appState, setAppState] = useState(STATES.LANDING)
  const [emotion, setEmotion] = useState(null)
  const [tasks, setTasks] = useState([])
  const [zenMode, setZenMode] = useState(false)

  // Persist & restore session
  useEffect(() => {
    const savedEmotion = loadFromStorage('zentask-emotion')
    const savedTasks = loadFromStorage('zentask-tasks')
    const savedState = loadFromStorage('zentask-state')
    if (window.location.pathname.endsWith('/flowchart.html')) {
      setAppState(STATES.FLOWCHART)
      return
    }
    if (savedState && savedEmotion && savedTasks?.length) {
      setEmotion(savedEmotion)
      setTasks(savedTasks)
      setAppState(savedState)
    }
  }, [])

  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname.endsWith('/flowchart.html')) {
        setAppState(STATES.FLOWCHART)
      } else if (appState === STATES.FLOWCHART) {
        setAppState(STATES.LANDING)
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [appState])

  function handleEmotionSelect(e) {
    setEmotion(e)
    saveToStorage('zentask-emotion', e)
    setAppState(STATES.DUMP)
    saveToStorage('zentask-state', STATES.DUMP)
  }

  function handleOrganize(rawText) {
    const parsed = parseAndPrioritizeTasks(rawText)
    setTasks(parsed)
    saveToStorage('zentask-tasks', parsed)
    window.history.replaceState({}, '', '/')
    setAppState(STATES.DASHBOARD)
    saveToStorage('zentask-state', STATES.DASHBOARD)
  }

  function handleViewFlowchart() {
    const url = '/flowchart.html'
    if (!window.location.pathname.endsWith(url)) {
      window.history.pushState({ page: 'flowchart' }, '', url)
    }
    setAppState(STATES.FLOWCHART)
  }

  function handleBackFromFlowchart() {
    window.history.replaceState({}, '', '/')
    setAppState(STATES.LANDING)
  }

  function handleStartJourney() {
    window.history.replaceState({}, '', '/')
    setAppState(STATES.ONBOARDING)
  }

  function handleComplete(id) {
    setTasks(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
      saveToStorage('zentask-tasks', updated)
      return updated
    })
  }

  function handleReset() {
    window.history.replaceState({}, '', '/')
    setAppState(STATES.ONBOARDING)
    setEmotion(null)
    setTasks([])
    setZenMode(false)
    localStorage.removeItem('zentask-emotion')
    localStorage.removeItem('zentask-tasks')
    localStorage.removeItem('zentask-state')
  }

  const auroraClass = zenMode
    ? 'zen'
    : appState === STATES.DASHBOARD
      ? emotion
      : ''

  return (
    <div className={`aurora-bg ${auroraClass} min-h-screen`}>
      <AnimatePresence mode="wait">
        {appState === STATES.LANDING && (
          <motion.div key="landing">
            <LandingPage onStartJourney={handleStartJourney} onViewFlowchart={handleViewFlowchart} />
          </motion.div>
        )}
        {appState === STATES.FLOWCHART && (
          <motion.div key="flowchart">
            <FlowchartPage onBack={handleBackFromFlowchart} onStartJourney={handleStartJourney} />
          </motion.div>
        )}
        {appState === STATES.ONBOARDING && (
          <motion.div key="onboarding">
            <OnboardingScreen onSelect={handleEmotionSelect} />
          </motion.div>
        )}
        {appState === STATES.DUMP && (
          <motion.div key="dump">
            <ChaosDumpScreen emotion={emotion} onOrganize={handleOrganize} />
          </motion.div>
        )}
        {appState === STATES.DASHBOARD && (
          <motion.div key="dashboard">
            <Dashboard
              tasks={tasks}
              emotion={emotion}
              zenMode={zenMode}
              onToggleZen={() => setZenMode(z => !z)}
              onComplete={handleComplete}
              onReset={handleReset}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
