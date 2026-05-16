import { motion, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect, useCallback } from 'react'
import { toPng } from 'html-to-image'
import type { BannerVariation, Platform } from '../../types/banner'

interface Props {
  variation: BannerVariation | null
  platform: Platform
  bgImage: string | null
}

const CANVAS_DISPLAY_MAX_W = 640
const CANVAS_DISPLAY_MAX_H = 480

function getDisplaySize(platform: Platform) {
  const scaleW = CANVAS_DISPLAY_MAX_W / platform.width
  const scaleH = CANVAS_DISPLAY_MAX_H / platform.height
  const scale = Math.min(scaleW, scaleH, 1)
  return {
    width: Math.round(platform.width * scale),
    height: Math.round(platform.height * scale),
    scale,
  }
}

export default function StudioCanvas({ variation, platform, bgImage }: Props) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [headline, setHeadline] = useState('')
  const [subheadline, setSubheadline] = useState('')
  const [ctaText, setCtaText] = useState('')
  const [exporting, setExporting] = useState(false)
  const [exportDone, setExportDone] = useState(false)

  useEffect(() => {
    if (!variation) return
    setHeadline(variation.headline)
    setSubheadline(variation.subheadline)
    setCtaText(variation.ctaText)
  }, [variation])

  const handleExport = useCallback(async () => {
    if (!canvasRef.current || !variation) return
    setExporting(true)
    try {
      const dataUrl = await toPng(canvasRef.current, {
        width: platform.width,
        height: platform.height,
        pixelRatio: Math.max(2, platform.width / (canvasRef.current.offsetWidth || 1)),
      })
      const link = document.createElement('a')
      link.download = `indigo-banner-${platform.id}-${Date.now()}.png`
      link.href = dataUrl
      link.click()
      setExportDone(true)
      setTimeout(() => setExportDone(false), 2500)
    } finally {
      setExporting(false)
    }
  }, [variation, platform])

  const display = getDisplaySize(platform)

  const isSquare = platform.width === platform.height
  const isPortrait = platform.height > platform.width
  const isWide = platform.width > platform.height * 2

  const headlineFontSize = isWide
    ? Math.max(10, display.width * 0.035)
    : isPortrait
    ? Math.max(14, display.width * 0.065)
    : Math.max(16, display.width * 0.055)

  const subFontSize = headlineFontSize * 0.55

  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 p-6 overflow-hidden">
      <AnimatePresence mode="wait">
        {!variation ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <motion.div
              className="text-7xl animate-float"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ✈️
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-white/60">Your banner canvas</h3>
              <p className="text-sm text-white/30 mt-1">Generate AI banners to see them here</p>
            </div>
            {/* Placeholder ghost canvas */}
            <div
              className="rounded-2xl border-2 border-dashed border-brand-border flex items-center justify-center"
              style={{ width: display.width, height: display.height }}
            >
              <span className="text-white/20 text-sm">
                {platform.width} × {platform.height}px
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={variation.id + platform.id}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="flex flex-col items-center gap-4"
          >
            {/* Canvas */}
            <div
              className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10"
              style={{ width: display.width, height: display.height }}
            >
              {/* Export div — actual banner */}
              <div
                ref={canvasRef}
                className="relative w-full h-full overflow-hidden"
                style={{ width: display.width, height: display.height }}
              >
                {/* Background */}
                {bgImage ? (
                  <img
                    src={bgImage}
                    alt="background"
                    className="absolute inset-0 w-full h-full object-cover"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{ background: variation.backgroundGradient }}
                  />
                )}

                {/* Color overlay */}
                <div
                  className="absolute inset-0"
                  style={{ background: variation.colorPalette.overlay }}
                />

                {/* Decorative blur circle */}
                <div
                  className="absolute rounded-full opacity-30 blur-3xl"
                  style={{
                    width: display.width * 0.6,
                    height: display.width * 0.6,
                    background: variation.colorPalette.accent,
                    top: '-20%',
                    right: '-10%',
                  }}
                />

                {/* IndiGo Logo watermark */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                    style={{ background: variation.colorPalette.primary }}
                  >
                    <span style={{ fontSize: Math.max(8, headlineFontSize * 0.4) }}>6E</span>
                  </div>
                  <span
                    className="font-black tracking-wider"
                    style={{ color: 'white', fontSize: Math.max(8, headlineFontSize * 0.4), textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}
                  >
                    IndiGo
                  </span>
                </div>

                {/* Content layout */}
                <div className={`absolute inset-0 flex flex-col p-4 ${
                  variation.layoutStyle === 'left-aligned'
                    ? 'justify-center items-start'
                    : variation.layoutStyle === 'bottom-third'
                    ? 'justify-end items-center pb-4'
                    : 'justify-center items-center'
                }`}>
                  {/* Headline — editable */}
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={e => setHeadline(e.currentTarget.textContent || '')}
                    className="banner-text-editable font-black leading-tight"
                    style={{
                      color: variation.colorPalette.text,
                      fontSize: headlineFontSize,
                      textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                      textAlign: variation.layoutStyle === 'left-aligned' ? 'left' : 'center',
                      maxWidth: '90%',
                      lineHeight: 1.15,
                    }}
                    dangerouslySetInnerHTML={{ __html: headline }}
                  />

                  {/* Subheadline — editable */}
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={e => setSubheadline(e.currentTarget.textContent || '')}
                    className="banner-text-editable mt-1.5"
                    style={{
                      color: variation.colorPalette.text,
                      fontSize: subFontSize,
                      textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                      textAlign: variation.layoutStyle === 'left-aligned' ? 'left' : 'center',
                      maxWidth: '85%',
                      opacity: 0.9,
                      fontWeight: 400,
                    }}
                    dangerouslySetInnerHTML={{ __html: subheadline }}
                  />

                  {/* CTA Button — editable */}
                  <motion.div
                    className="mt-3 flex-shrink-0"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: 'spring' }}
                  >
                    <div
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={e => setCtaText(e.currentTarget.textContent || '')}
                      className="banner-text-editable px-4 py-1.5 font-black cursor-pointer"
                      style={{
                        background: variation.colorPalette.accent || variation.colorPalette.secondary,
                        color: '#fff',
                        borderRadius: 100,
                        fontSize: subFontSize * 1.1,
                        textShadow: '0 1px 2px rgba(0,0,0,0.3)',
                        boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
                        whiteSpace: 'nowrap',
                      }}
                      dangerouslySetInnerHTML={{ __html: ctaText }}
                    />
                  </motion.div>
                </div>

                {/* Bottom brand bar */}
                <div
                  className="absolute bottom-0 left-0 right-0 flex justify-between items-center px-3 py-1.5"
                  style={{ background: 'rgba(0,0,0,0.35)' }}
                >
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: Math.max(6, subFontSize * 0.7) }}>
                    {platform.name}
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: Math.max(6, subFontSize * 0.7) }}>
                    {platform.width}×{platform.height}
                  </span>
                </div>
              </div>
            </div>

            {/* Toolbar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-3"
            >
              <span className="text-xs text-white/40">✏️ Click any text to edit</span>
              <div className="w-px h-4 bg-brand-border" />

              <motion.button
                onClick={handleExport}
                disabled={exporting}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 px-5 py-2 rounded-xl font-bold text-sm text-white transition-all disabled:opacity-50"
                style={{
                  background: exportDone
                    ? 'linear-gradient(135deg, #16A34A, #22C55E)'
                    : 'linear-gradient(135deg, #1B4FA8, #00B4D8)',
                }}
              >
                {exportDone ? '✓ Downloaded!' : exporting ? '⏳ Exporting...' : '⬇️ Export PNG'}
              </motion.button>

              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: variation.colorPalette.primary }}
                />
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: variation.colorPalette.secondary }}
                />
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: variation.colorPalette.accent }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
