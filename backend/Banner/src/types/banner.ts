export interface CampaignBrief {
  campaignType: 'promotional' | 'seasonal' | 'destination' | 'loyalty' | 'sale'
  destination: string
  offer: string
  season: string
  mood: 'energetic' | 'luxury' | 'playful' | 'minimal' | 'bold'
  ctaStyle: 'urgent' | 'soft' | 'informative'
}

export interface ColorPalette {
  primary: string
  secondary: string
  accent: string
  text: string
  overlay: string
}

export interface BannerVariation {
  id: string
  concept: string
  headline: string
  subheadline: string
  ctaText: string
  colorPalette: ColorPalette
  backgroundPrompt: string
  backgroundGradient: string
  layoutStyle: 'centered' | 'left-aligned' | 'bottom-third'
  emoji: string
}

export interface AIGenerationResult {
  variations: BannerVariation[]
}

export interface Platform {
  id: string
  name: string
  icon: string
  width: number
  height: number
  category: 'social' | 'display'
}

export type GenerationStep = {
  id: string
  label: string
  done: boolean
}
