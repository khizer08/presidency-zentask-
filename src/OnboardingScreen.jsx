import { motion } from 'framer-motion'

const emotions = [
  {
    id: 'overwhelmed',
    emoji: '😓',
    label: 'Overwhelmed',
    sub: 'My mind is racing',
    color: 'from-purple-200 to-pink-200',
    border: 'border-purple-300',
  },
  {
    id: 'normal',
    emoji: '🙂',
    label: 'Normal',
    sub: 'Feeling okay today',
    color: 'from-blue-200 to-teal-200',
    border: 'border-blue-300',
  },
  {
    id: 'focused',
    emoji: '💪',
    label: 'Focused',
    sub: 'Ready to crush it',
    color: 'from-emerald-200 to-cyan-200',
    border: 'border-emerald-300',
  },
]

export default function OnboardingScreen({ onSelect }) {
  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.7 }}
    >
      <motion.div
        className="text-center mb-12 max-w-lg"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="text-5xl mb-5"
          animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          🧘
        </motion.div>
        <h1
          className="text-4xl sm:text-5xl font-bold text-slate-800 leading-tight mb-4"
          style={{ fontFamily: 'Sora, sans-serif', letterSpacing: '-0.02em' }}
        >
          Clear your mind.
          <br />
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}
          >
            Focus on what matters.
          </span>
        </h1>
        <p className="text-slate-500 text-lg font-light" style={{ fontFamily: 'DM Sans, sans-serif' }}>
          ZenTask adapts to your mental state. Let's start there.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mb-8"
      >
        <p
          className="text-center text-slate-600 font-medium text-lg"
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          How are you feeling right now?
        </p>
      </motion.div>

      <div
        className="emotion-cards-grid w-full max-w-2xl"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}
      >
        {emotions.map((e, i) => (
          <motion.button
            key={e.id}
            className={`emotion-card rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-3 cursor-pointer border ${e.border} w-full`}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.6 + i * 0.12, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onSelect(e.id)}
          >
            <motion.span
              className="text-4xl sm:text-5xl"
              whileHover={{ scale: 1.2, rotate: 10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {e.emoji}
            </motion.span>
            <div className="text-center">
              <p
                className="font-bold text-slate-800 text-base sm:text-lg"
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                {e.label}
              </p>
              <p className="text-slate-500 text-xs sm:text-sm mt-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                {e.sub}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      <motion.p
        className="text-slate-400 text-sm mt-10 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ fontFamily: 'DM Sans, sans-serif' }}
      >
        No judgment here. Your answer shapes your experience.
      </motion.p>
    </motion.div>
  )
}
