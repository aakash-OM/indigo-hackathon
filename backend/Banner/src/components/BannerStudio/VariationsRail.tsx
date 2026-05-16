import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { BannerVariation } from '../../types/banner'

interface Props {
  variations: BannerVariation[]
  activeId: string
  onSelect: (v: BannerVariation) => void
  bgImages: Record<string, string | null>
  onRegenerate: () => void
  loading: boolean
}

function StreamingText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    setDisplayed('')
    const timer = setTimeout(() => {
      let i = 0
      const interval = setInterval(() => {
        if (i <= text.length) {
          setDisplayed(text.slice(0, i))
          i++
        } else {
          clearInterval(interval)
        }
      }, 25)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(timer)
  }, [text, delay])

  return <span>{displayed}</span>
}

export default function VariationsRail({
  variations, activeId, onSelect, bgImages, onRegenerate, loading,
}: Props) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-brand-border flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white">AI Variations</h3>
          <p className="text-xs text-blue-300/50">{variations.length} concepts generated</p>
        </div>
        {variations.length > 0 && (
          <button
            onClick={onRegenerate}
            disabled={loading}
            className="text-xs px-3 py-1.5 rounded-lg border border-brand-border text-blue-300 hover:border-blue-500 hover:text-white transition-all disabled:opacity-40"
          >
            🔄 Redo
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence mode="popLayout">
          {variations.length === 0 && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-48 text-center"
            >
              <div className="text-4xl mb-3 animate-float">🎨</div>
              <p className="text-sm text-white/40">Fill the brief and click</p>
              <p className="text-sm font-semibold text-white/60">Generate AI Banners</p>
            </motion.div>
          )}

          {loading && variations.length === 0 && (
            [1, 2, 3].map(i => (
              <div key={i} className="rounded-xl overflow-hidden border border-brand-border">
                <div className="h-36 shimmer-bg" />
                <div className="p-3 space-y-2">
                  <div className="h-3 rounded shimmer-bg w-3/4" />
                  <div className="h-2 rounded shimmer-bg w-1/2" />
                </div>
              </div>
            ))
          )}

          {variations.map((v, idx) => {
            const isActive = v.id === activeId
            const bgImg = bgImages[v.id]

            return (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15, type: 'spring', stiffness: 260, damping: 20 }}
                onClick={() => onSelect(v)}
                className={`relative rounded-xl overflow-hidden cursor-pointer border-2 transition-all duration-300 ${
                  isActive
                    ? 'border-cyan-400 shadow-lg shadow-cyan-900/40'
                    : 'border-brand-border hover:border-blue-500/60'
                }`}
              >
                {/* Thumbnail */}
                <div
                  className="h-36 relative overflow-hidden"
                  style={{
                    background: bgImg ? undefined : v.backgroundGradient || v.colorPalette.primary,
                  }}
                >
                  {bgImg && (
                    <img
                      src={bgImg}
                      alt={v.concept}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  {/* Overlay */}
                  <div
                    className="absolute inset-0"
                    style={{ background: v.colorPalette.overlay }}
                  />

                  {/* Mini layout preview */}
                  <div className={`absolute inset-0 flex flex-col justify-center p-3 ${
                    v.layoutStyle === 'left-aligned' ? 'items-start' :
                    v.layoutStyle === 'bottom-third' ? 'items-center justify-end pb-3' :
                    'items-center'
                  }`}>
                    <div
                      className="text-xs font-black leading-tight truncate max-w-full text-center"
                      style={{ color: v.colorPalette.text, textShadow: '0 1px 4px rgba(0,0,0,0.6)', fontSize: '10px' }}
                    >
                      <StreamingText text={v.headline} delay={idx * 200} />
                    </div>
                    <div
                      className="mt-1 text-center"
                      style={{
                        background: v.colorPalette.accent || v.colorPalette.secondary,
                        color: '#fff',
                        fontSize: '7px',
                        fontWeight: 800,
                        padding: '2px 8px',
                        borderRadius: '20px',
                      }}
                    >
                      {v.ctaText}
                    </div>
                  </div>

                  {/* Variation badge */}
                  <div className="absolute top-2 left-2 text-xs px-1.5 py-0.5 rounded-full font-bold"
                    style={{ background: v.colorPalette.primary, color: '#fff', fontSize: '9px' }}>
                    V{idx + 1}
                  </div>

                  {isActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-2 right-2 w-5 h-5 bg-cyan-400 rounded-full flex items-center justify-center text-xs font-bold text-black"
                    >
                      ✓
                    </motion.div>
                  )}
                </div>

                {/* Info */}
                <div className="p-3 bg-brand-card">
                  <div className="flex items-start gap-2">
                    <span className="text-lg flex-shrink-0">{v.emoji}</span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">
                        <StreamingText text={v.concept} delay={idx * 150} />
                      </p>
                      <p className="text-xs text-white/50 truncate">
                        <StreamingText text={v.subheadline} delay={idx * 250} />
                      </p>
                    </div>
                  </div>

                  {/* Color swatches */}
                  <div className="flex gap-1 mt-2">
                    {Object.values(v.colorPalette).slice(0, 4).map((c, ci) => (
                      <motion.div
                        key={ci}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: idx * 0.15 + ci * 0.05 }}
                        className="w-4 h-4 rounded-full border border-white/20 flex-shrink-0"
                        style={{ background: c }}
                        title={c}
                      />
                    ))}
                  </div>

                  {isActive && (
                    <div className="mt-2 text-xs text-cyan-400 font-semibold flex items-center gap-1">
                      <span>●</span> Active in Editor
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
