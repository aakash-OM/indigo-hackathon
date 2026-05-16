import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import BannerStudio from './components/BannerStudio/BannerStudio'
import CopywritingTab from './components/placeholders/CopywritingTab'
import SocialMediaTab from './components/placeholders/SocialMediaTab'

type Tab = 'banner' | 'copy' | 'social'

const TABS = [
  { id: 'banner' as Tab, label: 'Banner Studio',    icon: '🖼️', badge: 'AI' },
  { id: 'copy'   as Tab, label: 'Copywriting',      icon: '✍️', badge: null },
  { id: 'social' as Tab, label: 'Social Posts',     icon: '📱', badge: null },
]

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('banner')

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#070D1A' }}>
      {/* Header */}
      <header className="flex-shrink-0 border-b border-brand-border"
        style={{ background: 'rgba(13,25,41,0.9)', backdropFilter: 'blur(12px)' }}>
        <div className="max-w-screen-2xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm text-white shadow-lg"
              style={{ background: 'linear-gradient(135deg, #1B4FA8, #00B4D8)' }}
            >
              6E
            </div>
            <div>
              <div className="text-base font-black text-white leading-none">IndiGo</div>
              <div className="text-xs text-blue-300/60 leading-none">Campaign Studio</div>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 ml-3 px-2.5 py-1 rounded-full border border-blue-500/30"
              style={{ background: 'rgba(27,79,168,0.1)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-blue-300/70">AI Powered</span>
            </div>
          </div>

          {/* Tabs */}
          <nav className="flex items-center gap-1">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-white'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="tab-bg"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: 'rgba(27,79,168,0.3)', border: '1px solid rgba(27,79,168,0.4)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.icon}</span>
                <span className="relative z-10">{tab.label}</span>
                {tab.badge && (
                  <span className="relative z-10 text-xs px-1.5 py-0.5 rounded-full font-bold text-white"
                    style={{ background: '#1B4FA8', fontSize: '9px' }}>
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2 text-xs text-white/30">
            <span>Gemini AI</span>
            <span className="text-brand-border">·</span>
            <span>Imagen 4</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex overflow-hidden max-w-screen-2xl w-full mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex overflow-hidden"
          >
            {activeTab === 'banner' && <BannerStudio />}
            {activeTab === 'copy'   && <CopywritingTab />}
            {activeTab === 'social' && <SocialMediaTab />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
