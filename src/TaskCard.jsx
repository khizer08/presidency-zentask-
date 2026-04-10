import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckIcon, AlertTriangle, ChevronDown } from 'lucide-react'
import { generateMicroSteps } from './utils.js'

export default function TaskCard({ task, onComplete, zenMode, isLarge = false }) {
  const [expanded, setExpanded] = useState(false)
  const [steps, setSteps] = useState(null)
  const [stepsDone, setStepsDone] = useState({})

  function handleSOS() {
    const s = generateMicroSteps(task.text)
    setSteps(s)
    setExpanded(true)
  }

  function toggleStep(id) {
    setStepsDone(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const allStepsDone = steps && steps.every(s => stepsDone[s.id])

  return (
    <motion.div
      layout
      className="glass-card rounded-3xl overflow-hidden"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        opacity: task.completed ? 0.55 : 1,
        transform: task.completed ? 'scale(0.98)' : undefined,
      }}
    >
      <div className={`p-5 sm:p-6 ${isLarge ? 'sm:p-8' : ''}`}>
        <div className="flex items-start gap-4">
          {/* Checkbox */}
          <motion.button
            className={`task-checkbox ${task.completed ? 'checked' : ''} mt-0.5`}
            style={{ width: isLarge ? '36px' : '28px', height: isLarge ? '36px' : '28px' }}
            onClick={() => onComplete(task.id)}
            whileTap={{ scale: 0.85 }}
            whileHover={{ scale: 1.1 }}
          >
            <AnimatePresence>
              {task.completed && (
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500 }}
                >
                  <CheckIcon size={isLarge ? 18 : 14} color="white" strokeWidth={3} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Task content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              {/* Priority dot */}
              <motion.span
                className={`priority-${task.priority} rounded-full inline-block`}
                style={{ width: 8, height: 8, flexShrink: 0 }}
                animate={{ scale: task.priority === 'high' ? [1, 1.3, 1] : 1 }}
                transition={{ duration: 2, repeat: task.priority === 'high' ? Infinity : 0 }}
              />
              <span
                className={`text-xs font-semibold uppercase tracking-wider ${
                  task.priority === 'high' ? 'text-orange-500' : 'text-violet-500'
                }`}
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                {task.priority === 'high' ? 'High Priority' : 'Normal'}
              </span>
            </div>
            <p
              className={`text-slate-700 font-medium leading-relaxed ${
                task.completed ? 'line-through text-slate-400' : ''
              } ${isLarge ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'} ${zenMode ? 'text-slate-100' : ''}`}
              style={{ fontFamily: 'Sora, sans-serif', letterSpacing: '-0.01em' }}
            >
              {task.text}
            </p>
          </div>
        </div>

        {/* SOS Button */}
        {!task.completed && !expanded && (
          <motion.div
            className="mt-4 flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.button
              className="sos-btn rounded-xl px-4 py-2 text-sm font-medium flex items-center gap-2 cursor-pointer"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
              onClick={handleSOS}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <AlertTriangle size={14} />
              🆘 Too overwhelming
            </motion.button>
          </motion.div>
        )}

        {/* Micro-steps expansion */}
        <AnimatePresence>
          {expanded && steps && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-5 pt-5 border-t border-white/40">
                <p
                  className="text-sm font-semibold text-violet-600 mb-3"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  ✨ Let's simplify this:
                </p>
                <div className="flex flex-col gap-2">
                  {steps.map((step, i) => (
                    <motion.button
                      key={step.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.4 }}
                      className="step-pill rounded-2xl px-4 py-3 flex items-center gap-3 text-left cursor-pointer w-full"
                      onClick={() => toggleStep(step.id)}
                    >
                      <motion.div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          stepsDone[step.id]
                            ? 'bg-violet-500'
                            : 'border-2 border-violet-300'
                        }`}
                        animate={stepsDone[step.id] ? { scale: [1, 1.3, 1] } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        {stepsDone[step.id] && <CheckIcon size={10} color="white" strokeWidth={3} />}
                      </motion.div>
                      <span
                        className={`text-sm ${stepsDone[step.id] ? 'line-through text-slate-400' : 'text-slate-600'}`}
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        {i + 1}. {step.text}
                      </span>
                    </motion.button>
                  ))}
                </div>

                {allStepsDone && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 text-center"
                  >
                    <p className="text-emerald-600 font-semibold text-sm" style={{ fontFamily: 'Sora, sans-serif' }}>
                      🎉 You did all the micro-steps! Ready to complete the task?
                    </p>
                    <motion.button
                      className="mt-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-xl text-sm font-medium cursor-pointer border border-emerald-200"
                      onClick={() => onComplete(task.id)}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      Mark task complete ✓
                    </motion.button>
                  </motion.div>
                )}

                <motion.button
                  className="mt-3 text-xs text-slate-400 flex items-center gap-1 cursor-pointer"
                  onClick={() => setExpanded(false)}
                  whileHover={{ color: '#6366f1' }}
                >
                  <ChevronDown size={12} style={{ transform: 'rotate(180deg)' }} />
                  Collapse
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
