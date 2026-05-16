import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { GenerationStep } from '../../types/banner'

interface Props {
  visible: boolean
  steps: GenerationStep[]
  currentStep: number
}

const PARTICLES = Array.from({ length: 20 }, (_, i) => i)

export default function GenerationOverlay({ visible, steps, currentStep }: Props) {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (!visible) return
    const t = setInterval(() => setTick(x => x + 1), 80)
    return () => clearInterval(t)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(7,13,26,0.96)', backdropFilter: 'blur(16px)' }}
        >
          {/* Animated background particles */}
          {PARTICLES.map(i => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: Math.random() * 4 + 2,
                height: Math.random() * 4 + 2,
                background: i % 3 === 0 ? '#1B4FA8' : i % 3 === 1 ? '#00B4D8' : '#FFD700',
                left: `${(i * 5.3) % 100}%`,
                top: `${(i * 7.7) % 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 2 + (i % 3),
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
            />
          ))}

          <div className="relative z-10 flex flex-col items-center gap-8 max-w-md w-full px-8">
            {/* Indigo logo ring animation */}
            <div className="relative flex items-center justify-center">
              <motion.div
                className="absolute rounded-full border-2 border-blue-500/30"
                style={{ width: 120, height: 120 }}
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute rounded-full border-2 border-cyan-400/40"
                style={{ width: 90, height: 90 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                style={{ background: 'linear-gradient(135deg, #1B4FA8, #00B4D8)' }}
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✈️
              </motion.div>
            </div>

            {/* Title */}
            <div className="text-center">
              <motion.h2
                className="text-2xl font-bold text-white mb-1"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                AI is crafting your banner
              </motion.h2>
              <p className="text-sm text-blue-300/70">IndiGo Campaign Studio</p>
            </div>

            {/* Steps */}
            <div className="w-full space-y-3">
              {steps.map((step, idx) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: idx <= currentStep ? 1 : 0.3, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 flex-shrink-0">
                    {step.done ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-xs font-bold"
                      >
                        ✓
                      </motion.div>
                    ) : idx === currentStep ? (
                      <motion.div
                        className="w-6 h-6 rounded-full border-2 border-cyan-400"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        style={{
                          borderTopColor: 'transparent',
                        }}
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-white/20" />
                    )}
                  </div>

                  <span
                    className={`text-sm font-medium transition-colors duration-300 ${
                      step.done
                        ? 'text-green-400'
                        : idx === currentStep
                        ? 'text-white'
                        : 'text-white/30'
                    }`}
                  >
                    {step.label}
                  </span>

                  {idx === currentStep && !step.done && (
                    <motion.span
                      className="text-cyan-400 text-xs ml-auto"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      {['...', '..', '.'][tick % 3]}
                    </motion.span>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #1B4FA8, #00B4D8)' }}
                animate={{ width: `${Math.round(((currentStep + 1) / steps.length) * 100)}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
