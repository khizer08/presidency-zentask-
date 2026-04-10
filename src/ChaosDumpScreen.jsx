import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function ChaosDumpScreen({ emotion, onOrganize }) {
  const [text, setText] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const emotionGreeting = {
    overwhelmed: "It's okay. Just let it all out below — no structure needed.",
    normal: "What's on your plate today? Dump it all below.",
    focused: "Ready to dominate? List everything you need to tackle.",
  }

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 py-12"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="w-full max-w-2xl">
        <motion.div
          className="mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-800 mb-3"
            style={{ fontFamily: 'Sora, sans-serif', letterSpacing: '-0.02em' }}
          >
            The Chaos Dump
          </h2>
          <p className="text-slate-500 text-base sm:text-lg" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            {emotionGreeting[emotion]}
          </p>
        </motion.div>

        <motion.div
          className="glass-card rounded-3xl overflow-hidden mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          style={{
            boxShadow: isFocused
              ? '0 0 0 2px rgba(139,92,246,0.4), 0 20px 60px rgba(100,80,160,0.15)'
              : '0 8px 32px rgba(100,80,160,0.1)',
            transition: 'box-shadow 0.3s ease',
          }}
        >
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Type everything on your mind... no need to organize. Just brain dump.&#10;&#10;Examples:&#10;• Finish that project report&#10;• Study for tomorrow's exam&#10;• Reply to emails&#10;• Buy groceries"
            className="w-full bg-transparent text-slate-700 text-base sm:text-lg resize-none p-6 sm:p-8 min-h-64 leading-relaxed placeholder-slate-400"
            style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
          />
          <div className="px-6 pb-4 flex justify-between items-center">
            <span className="text-slate-400 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Separate tasks with commas, new lines, or spaces
            </span>
            <span className="text-slate-400 text-xs">
              {text.split(/[\n,\s]+/).filter(t => t.trim()).length} items
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex justify-center"
        >
          <motion.button
            className="glow-btn text-white font-bold px-8 py-4 rounded-2xl flex items-center gap-3 text-base sm:text-lg cursor-pointer border-0"
            style={{ fontFamily: 'Sora, sans-serif', letterSpacing: '-0.01em' }}
            onClick={() => text.trim() && onOrganize(text)}
            whileTap={{ scale: 0.96 }}
            animate={text.trim() ? { scale: [1, 1.02, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles size={20} />
            </motion.span>
            Organize My Chaos
          </motion.button>
        </motion.div>

        {!text.trim() && (
          <motion.p
            className="text-center text-slate-400 text-sm mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Type something above to continue
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}
