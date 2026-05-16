import type { CampaignBrief, AIGenerationResult, BannerVariation } from '../types/banner'

const GEMINI_KEY = 'AIzaSyD-ZLqNEGB_rQXcF_DuKK91TDMEqgKFa0A'
const GEMINI_TEXT_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_KEY}`
const GEMINI_IMAGE_URL = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${GEMINI_KEY}`

function buildCopyPrompt(brief: CampaignBrief): string {
  return `You are a senior creative director for IndiGo Airlines — India's largest low-cost carrier.
Brand identity: Blue (#1B4FA8), White, energetic, modern, aspirational yet affordable. Tagline: "Let's IndiGo".

Generate exactly 3 distinct banner campaign variations for the following brief:
- Campaign Type: ${brief.campaignType}
- Destination: ${brief.destination || 'Multiple destinations'}
- Offer/Message: ${brief.offer || 'Great fares'}
- Season/Occasion: ${brief.season || 'All year'}
- Creative Mood: ${brief.mood}
- CTA Style: ${brief.ctaStyle}

Return ONLY a valid JSON object (no markdown, no code blocks) with this exact structure:
{
  "variations": [
    {
      "id": "v1",
      "concept": "2-3 word creative direction name",
      "headline": "max 6 words, punchy airline headline",
      "subheadline": "max 10 words, supporting message with destination/offer details",
      "ctaText": "max 3 words action",
      "colorPalette": {
        "primary": "#hex",
        "secondary": "#hex",
        "accent": "#hex",
        "text": "#ffffff",
        "overlay": "rgba(r,g,b,0.65)"
      },
      "backgroundPrompt": "detailed photographic prompt for Imagen 4 — airline travel imagery, ${brief.destination} destination, professional photography, vibrant",
      "backgroundGradient": "CSS linear-gradient string using the palette colors",
      "layoutStyle": "centered",
      "emoji": "single relevant emoji"
    }
  ]
}

Rules:
- Each variation MUST feel visually distinct (different color palettes, different emotional tones)
- Variation 1: Bold/energetic — use IndiGo blue (#1B4FA8) as primary
- Variation 2: Premium/warm — use a sunset/golden palette
- Variation 3: Fresh/minimal — use teal/white palette
- Always include IndiGo blue in at least the overlay or accent
- Headlines must be memorable, punchy, airline-marketing quality
- backgroundPrompt must be photorealistic travel photography style
- layoutStyle must be one of: "centered", "left-aligned", "bottom-third"`
}

export async function generateBannerCopy(brief: CampaignBrief): Promise<AIGenerationResult> {
  const prompt = buildCopyPrompt(brief)

  const response = await fetch(GEMINI_TEXT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.9,
        topP: 0.95,
        maxOutputTokens: 2048,
      },
    }),
  })

  if (!response.ok) {
    const err = await response.json()
    throw new Error(err?.error?.message || 'Copy generation failed')
  }

  const data = await response.json()
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? ''

  const cleaned = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()

  try {
    const parsed = JSON.parse(cleaned) as AIGenerationResult
    return parsed
  } catch {
    throw new Error('Failed to parse AI response as JSON')
  }
}

export async function generateBackgroundImage(prompt: string): Promise<string | null> {
  try {
    const fullPrompt = `${prompt}, professional airline travel photography, vibrant colors, 16:9 landscape, high quality, photorealistic, IndiGo blue accents`

    const response = await fetch(GEMINI_IMAGE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        instances: [{ prompt: fullPrompt }],
        parameters: { sampleCount: 1 },
      }),
    })

    if (!response.ok) return null

    const data = await response.json()
    const b64 = data?.predictions?.[0]?.bytesBase64Encoded
    if (!b64) return null

    return `data:image/png;base64,${b64}`
  } catch {
    return null
  }
}

export function getMockResult(brief: CampaignBrief): AIGenerationResult {
  const dest = brief.destination || 'Your Dream Destination'
  return {
    variations: [
      {
        id: 'v1',
        concept: 'Bold Escape',
        headline: `Fly to ${dest} for Less`,
        subheadline: `${brief.offer || 'Unbeatable fares'} — Book before they fly away`,
        ctaText: 'Book Now',
        colorPalette: {
          primary: '#1B4FA8', secondary: '#00B4D8', accent: '#FFD700',
          text: '#ffffff', overlay: 'rgba(27,79,168,0.70)',
        },
        backgroundPrompt: `Aerial view of ${dest}, turquoise water, vibrant travel photography`,
        backgroundGradient: 'linear-gradient(135deg, #1B4FA8 0%, #0D2B5E 50%, #00B4D8 100%)',
        layoutStyle: 'centered',
        emoji: '✈️',
      },
      {
        id: 'v2',
        concept: 'Golden Horizon',
        headline: `${dest} Awaits You`,
        subheadline: `${brief.offer || 'Special fares'} — Your journey starts here`,
        ctaText: 'Explore Now',
        colorPalette: {
          primary: '#E8A020', secondary: '#C44B1A', accent: '#1B4FA8',
          text: '#ffffff', overlay: 'rgba(200,80,20,0.65)',
        },
        backgroundPrompt: `Sunset over ${dest} cityscape, golden hour travel photography, warm tones`,
        backgroundGradient: 'linear-gradient(135deg, #E8A020 0%, #C44B1A 50%, #8B1A1A 100%)',
        layoutStyle: 'left-aligned',
        emoji: '🌅',
      },
      {
        id: 'v3',
        concept: 'Fresh Minimal',
        headline: `Go to ${dest}`,
        subheadline: `${brief.offer || 'Great deals'} — Simple. Fast. IndiGo.`,
        ctaText: 'Get Deal',
        colorPalette: {
          primary: '#00B4D8', secondary: '#0077A8', accent: '#1B4FA8',
          text: '#ffffff', overlay: 'rgba(0,100,140,0.60)',
        },
        backgroundPrompt: `${dest} beach or landmark, minimal clean travel photography, teal tones`,
        backgroundGradient: 'linear-gradient(135deg, #00B4D8 0%, #0077A8 50%, #004F6E 100%)',
        layoutStyle: 'bottom-third',
        emoji: '🌊',
      },
    ] as BannerVariation[],
  }
}
