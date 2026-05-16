import { motion } from 'framer-motion'
import type { CampaignBrief } from '../../types/banner'

interface Props {
  brief: CampaignBrief
  onChange: (b: Partial<CampaignBrief>) => void
  onGenerate: () => void
  loading: boolean
}

const CAMPAIGN_TYPES = [
  { id: 'promotional', label: 'Promo',      icon: '🎯' },
  { id: 'seasonal',    label: 'Seasonal',   icon: '🌸' },
  { id: 'destination', label: 'Destination',icon: '🗺️' },
  { id: 'loyalty',     label: 'Loyalty',    icon: '⭐' },
  { id: 'sale',        label: 'Sale',       icon: '💸' },
] as const

const MOODS = [
  { id: 'energetic', label: 'Energetic', color: '#FF6B35' },
  { id: 'luxury',    label: 'Luxury',    color: '#9B59B6' },
  { id: 'playful',   label: 'Playful',   color: '#2ECC71' },
  { id: 'minimal',   label: 'Minimal',   color: '#95A5A6' },
  { id: 'bold',      label: 'Bold',      color: '#E74C3C' },
] as const

const CTA_STYLES = [
  { id: 'urgent',      label: '🔥 Urgent' },
  { id: 'soft',        label: '✨ Soft' },
  { id: 'informative', label: 'ℹ️ Inform' },
] as const

export default function BriefPanel({ brief, onChange, onGenerate, loading }: Props) {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <div className="p-5 border-b border-brand-border">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">🎨</span>
          <h2 className="text-base font-bold text-white">Campaign Brief</h2>
        </div>
        <p className="text-xs text-blue-300/60">Fill in your campaign details to generate AI banners</p>
      </div>

      <div className="flex-1 p-5 space-y-5 overflow-y-auto">
        {/* Campaign Type */}
        <div>
          <label className="text-xs font-semibold text-blue-300/80 uppercase tracking-wider mb-2 block">
            Campaign Type
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {CAMPAIGN_TYPES.map(t => (
              <button
                key={t.id}
                onClick={() => onChange({ campaignType: t.id })}
                className={`flex flex-col items-center gap-1 p-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                  brief.campaignType === t.id
                    ? 'bg-blue-600 text-white border border-blue-400 shadow-lg shadow-blue-900/50'
                    : 'bg-brand-card text-white/60 border border-brand-border hover:border-blue-500/50 hover:text-white'
                }`}
              >
                <span className="text-lg">{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Destination */}
        <div>
          <label className="text-xs font-semibold text-blue-300/80 uppercase tracking-wider mb-2 block">
            Destination ✈️
          </label>
          <input
            type="text"
            value={brief.destination}
            onChange={e => onChange({ destination: e.target.value })}
            placeholder="e.g. Goa, Dubai, Maldives..."
            className="w-full px-3 py-2.5 rounded-lg bg-brand-card border border-brand-border text-white text-sm placeholder-white/30 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
          />
        </div>

        {/* Offer */}
        <div>
          <label className="text-xs font-semibold text-blue-300/80 uppercase tracking-wider mb-2 block">
            Offer / Message 💸
          </label>
          <input
            type="text"
            value={brief.offer}
            onChange={e => onChange({ offer: e.target.value })}
            placeholder="e.g. Flat 30% OFF, Free baggage..."
            className="w-full px-3 py-2.5 rounded-lg bg-brand-card border border-brand-border text-white text-sm placeholder-white/30 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
          />
        </div>

        {/* Season */}
        <div>
          <label className="text-xs font-semibold text-blue-300/80 uppercase tracking-wider mb-2 block">
            Season / Occasion 📅
          </label>
          <input
            type="text"
            value={brief.season}
            onChange={e => onChange({ season: e.target.value })}
            placeholder="e.g. Summer 2025, Diwali, Monsoon..."
            className="w-full px-3 py-2.5 rounded-lg bg-brand-card border border-brand-border text-white text-sm placeholder-white/30 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
          />
        </div>

        {/* Mood */}
        <div>
          <label className="text-xs font-semibold text-blue-300/80 uppercase tracking-wider mb-2 block">
            Creative Mood
          </label>
          <div className="flex flex-wrap gap-2">
            {MOODS.map(m => (
              <button
                key={m.id}
                onClick={() => onChange({ mood: m.id })}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                  brief.mood === m.id
                    ? 'text-white border-transparent'
                    : 'bg-transparent text-white/50 border-brand-border hover:text-white hover:border-white/30'
                }`}
                style={brief.mood === m.id ? { background: m.color, borderColor: m.color } : {}}
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: m.color }}
                />
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* CTA Style */}
        <div>
          <label className="text-xs font-semibold text-blue-300/80 uppercase tracking-wider mb-2 block">
            CTA Style
          </label>
          <div className="flex gap-2">
            {CTA_STYLES.map(c => (
              <button
                key={c.id}
                onClick={() => onChange({ ctaStyle: c.id })}
                className={`flex-1 py-2 rounded-lg text-xs font-medium border transition-all duration-200 ${
                  brief.ctaStyle === c.id
                    ? 'bg-blue-600 border-blue-400 text-white'
                    : 'bg-brand-card border-brand-border text-white/50 hover:border-blue-500/50 hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <div className="p-5 border-t border-brand-border">
        <motion.button
          onClick={onGenerate}
          disabled={loading}
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
          className={`w-full py-3.5 rounded-xl font-bold text-sm text-white relative overflow-hidden transition-all duration-300 ${
            loading ? 'opacity-70 cursor-not-allowed' : 'animate-glow-pulse cursor-pointer'
          }`}
          style={{
            background: 'linear-gradient(135deg, #1B4FA8 0%, #00B4D8 100%)',
          }}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="inline-block"
              >
                ⚙️
              </motion.span>
              Generating...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              ✨ Generate AI Banners
            </span>
          )}
        </motion.button>
        <p className="text-center text-xs text-white/30 mt-2">Powered by Gemini AI + Imagen 4</p>
      </div>
    </div>
  )
}
