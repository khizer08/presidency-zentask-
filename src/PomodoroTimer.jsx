import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw } from 'lucide-react'

const TOTAL = 25 * 60

export default function PomodoroTimer() {
  const [seconds, setSeconds] = useState(TOTAL)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => {
          if (s <= 1) { setRunning(false); return 0 }
          return s - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const pct = ((TOTAL - seconds) / TOTAL) * 100
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0')
  const secs = String(seconds % 60).padStart(2, '0')

  const r = 38
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ

  return (
    <motion.div
      className="glass-card rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center gap-5 flex-1">
        <div className="relative" style={{ width: 88, height: 88 }}>
          <svg width="88" height="88" viewBox="0 0 88 88">
            <circle cx="44" cy="44" r={r} fill="none" stroke="rgba(139,92,246,0.1)" strokeWidth="5" />
            <motion.circle
              cx="44" cy="44" r={r}
              fill="none"
              stroke="url(#timerGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${circ}`}
              style={{ transform: 'rotate(-90deg)', transformOrigin: '44px 44px' }}
            />
            <defs>
              <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#67e8f9" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-bold text-slate-700 text-base" style={{ fontFamily: 'Sora, sans-serif' }}>
              {mins}:{secs}
            </span>
          </div>
        </div>

        <div>
          <p className="font-bold text-slate-700 text-sm mb-0.5" style={{ fontFamily: 'Sora, sans-serif' }}>
            {running ? '🔴 Focus Session Active' : seconds === 0 ? '✅ Session Complete!' : '⏱ Pomodoro Timer'}
          </p>
          <p className="text-slate-400 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            {running ? '25-min deep work session' : 'Start your focus block'}
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <motion.button
          className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer"
          style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)' }}
          onClick={() => setRunning(r => !r)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
        >
          {running
            ? <Pause size={16} color="#7c3aed" />
            : <Play size={16} color="#7c3aed" />
          }
        </motion.button>
        <motion.button
          className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer"
          style={{ background: 'rgba(100,100,100,0.1)', border: '1px solid rgba(100,100,100,0.2)' }}
          onClick={() => { setSeconds(TOTAL); setRunning(false) }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
        >
          <RotateCcw size={14} color="#94a3b8" />
        </motion.button>
      </div>
    </motion.div>
  )
}
