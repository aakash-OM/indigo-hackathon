import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import type { CampaignBrief, BannerVariation, Platform, GenerationStep } from '../../types/banner'
import { DEFAULT_PLATFORM } from '../../constants/platforms'
import { generateBannerCopy, generateBackgroundImage, getMockResult } from '../../services/aiService'
import BriefPanel from './BriefPanel'
import GenerationOverlay from './GenerationOverlay'
import VariationsRail from './VariationsRail'
import StudioCanvas from './StudioCanvas'
import PlatformSelector from './PlatformSelector'

const DEFAULT_BRIEF: CampaignBrief = {
  campaignType: 'promotional',
  destination: '',
  offer: '',
  season: '',
  mood: 'energetic',
  ctaStyle: 'urgent',
}

const STEPS: GenerationStep[] = [
  { id: 's1', label: 'Analyzing campaign brief',        done: false },
  { id: 's2', label: 'Generating creative concepts',    done: false },
  { id: 's3', label: 'Crafting headlines & copy',       done: false },
  { id: 's4', label: 'Building color palettes',         done: false },
  { id: 's5', label: 'Generating AI background images', done: false },
  { id: 's6', label: 'Assembling final banners',        done: false },
]

function sleep(ms: number) {
  return new Promise(r => setTimeout(r, ms))
}

export default function BannerStudio() {
  const [brief, setBrief] = useState<CampaignBrief>(DEFAULT_BRIEF)
  const [variations, setVariations] = useState<BannerVariation[]>([])
  const [activeVariation, setActiveVariation] = useState<BannerVariation | null>(null)
  const [bgImages, setBgImages] = useState<Record<string, string | null>>({})
  const [platform, setPlatform] = useState<Platform>(DEFAULT_PLATFORM)
  const [loading, setLoading] = useState(false)
  const [steps, setSteps] = useState<GenerationStep[]>(STEPS)
  const [currentStep, setCurrentStep] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const advanceStep = useCallback((idx: number) => {
    setCurrentStep(idx)
    setSteps(prev => prev.map((s, i) => ({ ...s, done: i < idx })))
  }, [])

  const handleGenerate = useCallback(async () => {
    setLoading(true)
    setError(null)
    setSteps(STEPS.map(s => ({ ...s, done: false })))
    setCurrentStep(0)
    setVariations([])
    setActiveVariation(null)
    setBgImages({})

    try {
      await sleep(600)
      advanceStep(1)

      // Call AI for copy
      let result
      try {
        result = await generateBannerCopy(brief)
        advanceStep(2)
      } catch (e) {
        console.warn('AI copy failed, using mock:', e)
        await sleep(800)
        result = getMockResult(brief)
        advanceStep(2)
      }

      await sleep(400)
      advanceStep(3)
      await sleep(500)
      advanceStep(4)

      const vars = result.variations
      setVariations(vars)
      setActiveVariation(vars[0] || null)

      // Generate background images in parallel
      advanceStep(4)
      const imagePromises = vars.map(async v => {
        const img = await generateBackgroundImage(v.backgroundPrompt)
        return { id: v.id, img }
      })

      advanceStep(5)

      const images = await Promise.allSettled(imagePromises)
      const imgMap: Record<string, string | null> = {}
      images.forEach(r => {
        if (r.status === 'fulfilled') imgMap[r.value.id] = r.value.img
      })
      setBgImages(imgMap)

      advanceStep(6)
      await sleep(500)

      setSteps(prev => prev.map(s => ({ ...s, done: true })))
      await sleep(400)
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Generation failed'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [brief, advanceStep])

  const handleSelectVariation = useCallback((v: BannerVariation) => {
    setActiveVariation(v)
  }, [])

  return (
    <div className="flex h-full relative overflow-hidden">
      {/* AI Generation Overlay */}
      <GenerationOverlay
        visible={loading}
        steps={steps}
        currentStep={currentStep}
      />

      {/* LEFT: Brief Panel */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="w-72 flex-shrink-0 border-r border-brand-border flex flex-col"
        style={{ background: 'rgba(13,25,41,0.6)' }}
      >
        <BriefPanel
          brief={brief}
          onChange={partial => setBrief(prev => ({ ...prev, ...partial }))}
          onGenerate={handleGenerate}
          loading={loading}
        />
      </motion.div>

      {/* CENTER: Canvas Area */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex-1 flex flex-col min-w-0"
        style={{ background: 'rgba(7,13,26,0.8)' }}
      >
        <PlatformSelector active={platform} onChange={setPlatform} />

        {error && (
          <div className="mx-6 mt-3 px-4 py-2 rounded-lg bg-red-900/30 border border-red-500/40 text-sm text-red-300">
            ⚠️ {error} — Using sample data for demo.
          </div>
        )}

        <StudioCanvas
          variation={activeVariation}
          platform={platform}
          bgImage={activeVariation ? bgImages[activeVariation.id] ?? null : null}
        />
      </motion.div>

      {/* RIGHT: Variations Rail */}
      <motion.div
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="w-72 flex-shrink-0 border-l border-brand-border flex flex-col"
        style={{ background: 'rgba(13,25,41,0.6)' }}
      >
        <VariationsRail
          variations={variations}
          activeId={activeVariation?.id ?? ''}
          onSelect={handleSelectVariation}
          bgImages={bgImages}
          onRegenerate={handleGenerate}
          loading={loading}
        />
      </motion.div>
    </div>
  )
}
