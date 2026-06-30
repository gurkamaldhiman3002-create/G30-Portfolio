'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'loading' | 'done'>('loading')
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) {
      onComplete()
      return
    }

    let raf: number
    const start = performance.now()
    const duration = 1800

    const tick = (now: number) => {
      const elapsed = now - start
      const pct = Math.min((elapsed / duration) * 100, 100)
      setProgress(Math.floor(pct))

      if (pct < 100) {
        raf = requestAnimationFrame(tick)
      } else {
        setPhase('done')
        setTimeout(onComplete, 600)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete, shouldReduceMotion])

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="loading"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: '#050208' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* Glowing background rings */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-[rgba(124,58,237,0.15)]"
                style={{ width: i * 220, height: i * 220 }}
                animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{
                  duration: 3,
                  delay: i * 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          {/* Initials monogram */}
          <motion.div
            className="relative mb-12"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {/* Outer ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-[rgba(124,58,237,0.5)]"
              style={{ margin: '-12px' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />

            {/* Inner glow box */}
            <div
              className="w-24 h-24 rounded-2xl flex items-center justify-center relative"
              style={{
                background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(76,29,149,0.3))',
                border: '1px solid rgba(124, 58, 237, 0.4)',
                boxShadow:
                  '0 0 30px rgba(124, 58, 237, 0.3), inset 0 0 20px rgba(124, 58, 237, 0.1)',
              }}
            >
              <span
                className="text-3xl font-bold"
                style={{
                  fontFamily: 'var(--font-heading)',
                  background: 'linear-gradient(135deg, #C084FC, #7C3AED)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                GD
              </span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.p
            className="text-lg font-medium tracking-[0.25em] uppercase mb-8 text-[rgba(224,224,255,0.5)]"
            style={{ fontFamily: 'var(--font-heading)' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Gurkamal Dhiman
          </motion.p>

          {/* Progress bar */}
          <div className="w-48 h-px bg-[rgba(124,58,237,0.2)] rounded-full overflow-hidden relative">
            <motion.div
              className="absolute left-0 top-0 h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #4C1D95, #C084FC)',
                boxShadow: '0 0 8px rgba(192, 132, 252, 0.6)',
              }}
            />
          </div>

          {/* Percentage */}
          <motion.span
            className="mt-3 text-xs font-mono text-[rgba(192,132,252,0.5)] tracking-widest"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {progress.toString().padStart(3, '0')}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
