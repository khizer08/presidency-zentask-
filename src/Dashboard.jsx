import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wind, RefreshCw, Trophy } from 'lucide-react'
import confetti from 'canvas-confetti'
import TaskCard from './TaskCard.jsx'
import PomodoroTimer from './PomodoroTimer.jsx'
import { getMotivationalText, saveToStorage } from './utils.js'

function ProgressBar({ completed, total }) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  return (
    <motion.div
      className="glass-card rounded-3xl p-5 sm:p-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex justify-between items-center mb-3">
        <p className="font-bold text-slate-700 text-sm sm:text-base" style={{ fontFamily: 'Sora, sans-serif' }}>
          {completed} of {total} tasks completed
        </p>
        <span className="text-violet-500 font-bold text-sm" style={{ fontFamily: 'Sora, sans-serif' }}>
          {pct}%
        </span>
      </div>
      <div className="h-2.5 rounded-full" style={{ background: 'rgba(139,92,246,0.1)' }}>
        <div className="progress-bar-inner h-full" style={{ width: `${pct}%` }} />
      </div>
      <p className="text-slate-400 text-xs sm:text-sm mt-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
        {getMotivationalText(completed, total)}
      </p>
    </motion.div>
  )
}

export default function Dashboard({ tasks, emotion, zenMode, onToggleZen, onComplete, onReset }) {
  const [prevCompleted, setPrevCompleted] = useState(0)
  const completed = tasks.filter(t => t.completed).length
  const total = tasks.length

  // Determine visible tasks based on emotion
  let visibleTasks = tasks
  if (!zenMode) {
    if (emotion === 'overwhelmed') {
      visibleTasks = tasks.filter(t => !t.completed).slice(0, 1)
    } else if (emotion === 'normal') {
      visibleTasks = tasks.filter(t => !t.completed).slice(0, 3)
    } else {
      visibleTasks = tasks.filter(t => !t.completed).slice(0, 5)
    }
    // Always keep completed tasks visible for context
    const completedVisible = tasks.filter(t => t.completed)
    const all = [...visibleTasks, ...completedVisible.slice(0, 2)]
    visibleTasks = [...new Map(all.map(t => [t.id, t])).values()]
  } else {
    visibleTasks = tasks.filter(t => !t.completed).slice(0, 1)
  }

  useEffect(() => {
    if (completed > prevCompleted && completed > 0) {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 }, colors: ['#a78bfa','#67e8f9','#6ee7b7','#f9a8d4'] })
      if (completed === total) {
        setTimeout(() => confetti({ particleCount: 200, spread: 100, origin: { y: 0.5 } }), 400)
      }
    }
    setPrevCompleted(completed)
  }, [completed])

  useEffect(() => {
    saveToStorage('zentask-tasks', tasks)
  }, [tasks])

  const emotionBadge = {
    overwhelmed: { label: '😓 Overwhelmed Mode', color: 'bg-purple-100 text-purple-600 border-purple-200' },
    normal: { label: '🙂 Normal Mode', color: 'bg-blue-100 text-blue-600 border-blue-200' },
    focused: { label: '💪 Focused Mode', color: 'bg-emerald-100 text-emerald-600 border-emerald-200' },
  }

  if (zenMode) {
    return (
      <motion.div
        className="min-h-screen flex flex-col items-center justify-center px-6 py-12 zen-mode-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.p
          className="text-white/50 text-sm font-medium mb-8 uppercase tracking-widest"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          Zen Mode Active
        </motion.p>
        <motion.p
          className="text-white/30 text-lg mb-10 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ fontFamily: 'DM Sans, sans-serif' }}
        >
          Let's just focus on one step.
        </motion.p>
        {visibleTasks.length > 0 ? (
          <motion.div
            className="w-full max-w-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="rounded-3xl p-8 sm:p-12 text-center"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <span
                  className={`w-3 h-3 rounded-full priority-${visibleTasks[0].priority}`}
                  style={{ display: 'inline-block' }}
                />
              </div>
              <p
                className="text-white text-2xl sm:text-4xl font-bold leading-snug mb-8"
                style={{ fontFamily: 'Sora, sans-serif', letterSpacing: '-0.02em' }}
              >
                {visibleTasks[0].text}
              </p>
              <motion.button
                className="bg-white/15 text-white border border-white/25 px-6 py-3 rounded-2xl font-medium cursor-pointer"
                style={{ fontFamily: 'Sora, sans-serif' }}
                onClick={() => onComplete(visibleTasks[0].id)}
                whileHover={{ background: 'rgba(255,255,255,0.25)', scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                ✓ Mark Done
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Trophy size={48} color="rgba(255,255,255,0.4)" className="mx-auto mb-4" />
            <p className="text-white/60 text-xl" style={{ fontFamily: 'Sora, sans-serif' }}>
              All done! Amazing work.
            </p>
          </motion.div>
        )}
        <motion.button
          className="floating-zen-btn mt-12 text-white/70 px-5 py-3 rounded-2xl text-sm font-medium cursor-pointer flex items-center gap-2"
          onClick={onToggleZen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          style={{ fontFamily: 'DM Sans, sans-serif' }}
        >
          <Wind size={14} />
          Exit Zen Mode
        </motion.button>
      </motion.div>
    )
  }

  return (
    <motion.div
      className="min-h-screen px-4 sm:px-8 py-8 sm:py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-800"
              style={{ fontFamily: 'Sora, sans-serif', letterSpacing: '-0.02em' }}
            >
              Your Focus Board
            </h2>
            <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full mt-2 border ${emotionBadge[emotion].color}`}
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              {emotionBadge[emotion].label}
            </div>
          </div>
          <motion.button
            className="glass rounded-2xl px-4 py-2.5 text-slate-500 text-sm font-medium flex items-center gap-2 cursor-pointer self-start sm:self-auto"
            onClick={onReset}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            <RefreshCw size={14} />
            Start Over
          </motion.button>
        </motion.div>

        {/* Pomodoro - focused only */}
        <AnimatePresence>
          {emotion === 'focused' && (
            <motion.div
              className="mb-5"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <PomodoroTimer />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="mb-6">
          <ProgressBar completed={completed} total={total} />
        </div>

        {/* Context label for emotion */}
        {emotion === 'overwhelmed' && (
          <motion.div
            className="glass rounded-2xl px-4 py-3 mb-5 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-slate-500 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              💜 You're showing up. That's what matters most.
              <br />
              <span className="text-violet-500 font-medium">Just focus on this one thing right now.</span>
            </p>
          </motion.div>
        )}

        {/* Task List */}
        <div className={`flex flex-col gap-4 ${emotion === 'overwhelmed' ? 'items-center' : ''}`}>
          <AnimatePresence mode="popLayout">
            {visibleTasks.map((task, i) => (
              <motion.div
                key={task.id}
                layout
                className={emotion === 'overwhelmed' ? 'w-full' : 'w-full'}
              >
                <TaskCard
                  task={task}
                  onComplete={onComplete}
                  zenMode={false}
                  isLarge={emotion === 'overwhelmed'}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Hidden tasks indicator */}
        {tasks.filter(t => !t.completed).length > visibleTasks.filter(t => !t.completed).length && (
          <motion.div
            className="mt-5 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-slate-400 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              {tasks.filter(t => !t.completed).length - visibleTasks.filter(t => !t.completed).length} more tasks waiting — complete these first 🌱
            </p>
          </motion.div>
        )}

        {completed === total && total > 0 && (
          <motion.div
            className="glass-card rounded-3xl p-8 mt-6 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <p className="text-4xl mb-3">🏆</p>
            <p
              className="text-slate-700 text-xl font-bold"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              Everything done!
            </p>
            <p className="text-slate-400 text-sm mt-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              You cleared your entire list. That's genuinely impressive.
            </p>
          </motion.div>
        )}

        {/* Floating Zen Mode Toggle */}
        <motion.div
          className="fixed bottom-6 right-4 sm:right-6 z-50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.button
            className="floating-zen-btn rounded-2xl px-4 py-3 text-slate-600 text-sm font-medium cursor-pointer flex items-center gap-2 shadow-lg"
            onClick={onToggleZen}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            <Wind size={15} />
            <span className="hidden sm:inline">🌊 Reduce Stress Mode</span>
            <span className="sm:hidden">🌊 Zen</span>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  )
}
