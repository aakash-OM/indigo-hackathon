import type { Platform } from '../types/banner'

export const PLATFORMS: Platform[] = [
  { id: 'ig-post',    name: 'Instagram Post',  icon: '📸', width: 1080, height: 1080, category: 'social'   },
  { id: 'ig-story',   name: 'Story',           icon: '📱', width: 1080, height: 1920, category: 'social'   },
  { id: 'fb-post',    name: 'Facebook',        icon: '👥', width: 1200, height: 630,  category: 'social'   },
  { id: 'twitter',    name: 'X / Twitter',     icon: '🐦', width: 1200, height: 675,  category: 'social'   },
  { id: 'linkedin',   name: 'LinkedIn',        icon: '💼', width: 1200, height: 627,  category: 'social'   },
  { id: 'display-lb', name: 'Leaderboard',     icon: '📊', width: 728,  height: 90,   category: 'display'  },
  { id: 'display-mr', name: 'Med Rectangle',   icon: '📦', width: 300,  height: 250,  category: 'display'  },
]

export const DEFAULT_PLATFORM = PLATFORMS[0]
