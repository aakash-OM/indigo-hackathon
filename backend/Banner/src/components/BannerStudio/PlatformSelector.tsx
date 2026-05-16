import { motion } from 'framer-motion'
import type { Platform } from '../../types/banner'
import { PLATFORMS } from '../../constants/platforms'

interface Props {
  active: Platform
  onChange: (p: Platform) => void
}

export default function PlatformSelector({ active, onChange }: Props) {
  return (
    <div className="flex items-center gap-2 px-4 py-3 border-b border-brand-border overflow-x-auto">
      <span className="text-xs text-white/40 font-medium flex-shrink-0">Platform:</span>
      {PLATFORMS.map(p => {
        const isActive = p.id === active.id
        return (
          <motion.button
            key={p.id}
            onClick={() => onChange(p)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 flex-shrink-0 ${
              isActive
                ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-900/30'
                : 'bg-brand-card border-brand-border text-white/50 hover:text-white hover:border-blue-500/40'
            }`}
          >
            <span>{p.icon}</span>
            <span>{p.name}</span>
            {isActive && (
              <span className="text-blue-200 text-xs opacity-70">
                {p.width}×{p.height}
              </span>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}
