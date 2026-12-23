import type { SceneId } from '../scenes'
import type { IconName } from '../components/Icon'

export interface MenuItem {
  id: string
  label: string
  icon: IconName
  scene: SceneId
}

export const MENU_ITEMS: MenuItem[] = [
  { id: 'home', label: 'Arrival', icon: 'home', scene: 'home' },
  { id: 'location', label: 'Location', icon: 'pin', scene: 'location' },
  { id: 'amenities', label: 'Amenities', icon: 'lotus', scene: 'amenities' },
  { id: 'inventory', label: 'Inventory', icon: 'plot', scene: 'inventory' },
  { id: 'brochure', label: 'Brochure', icon: 'book', scene: 'brochure' },
]

/** Right-hand navigation. */
export const INFO_ITEMS: MenuItem[] = [
  { id: 'project-info', label: 'Project Info', icon: 'info', scene: 'project-info' },
  { id: 'walkthrough', label: 'Walkthrough', icon: 'play', scene: 'walkthrough' },
  { id: 'gallery', label: 'Gallery', icon: 'gallery', scene: 'gallery' },
  { id: '360', label: '360° View', icon: 'vr', scene: '360' },
]

export const BROCHURE_SLIDE_COUNT = 55

/** Pages of the Hiranandani Sands brochure PDF (public/brochure/slide-00.webp ... slide-54.webp, 1200px high). */
export const slideSrc = (index: number) => `/brochure/slide-${String(index).padStart(2, '0')}.webp`

/** Main interface of the Hiranandani Sands site, where the Back button leads. */
export const SANDS_URL = 'https://sands-glass-gallery.vercel.app'

export interface OptionItem {
  id: string
  label: string
  icon: IconName
}

export const AMENITY_HUBS: OptionItem[] = [
  { id: 'wellness', label: 'Wellness Hub', icon: 'wellness' },
  { id: 'sanctuary', label: 'Green Sanctuary', icon: 'tree' },
  { id: 'beach', label: 'Beach Hub', icon: 'umbrella' },
  { id: 'sport', label: 'Sports Hub', icon: 'sport' },
  { id: 'family', label: 'Family Hub', icon: 'family' },
]


export type PoiCategory =
  | 'road'
  | 'airport'
  | 'landmark'
  | 'mall'
  | 'restaurant'
  | 'university'
  | 'entertainment'
  | 'park'
  | 'metro'

/** Legend entries: same labels and emoji the reference uses for the legend and the map markers. */
export const POI_CATEGORIES: { id: PoiCategory; label: string; emoji: string }[] = [
  { id: 'road', label: 'Major Road', emoji: '🛣️' },
  { id: 'airport', label: 'Airport', emoji: '✈️' },
  { id: 'landmark', label: 'Landmark', emoji: '🏙️' },
  { id: 'mall', label: 'Shopping Mall', emoji: '🛍️' },
  { id: 'restaurant', label: 'Restaurant', emoji: '🍽️' },
  { id: 'university', label: 'University', emoji: '🎓' },
  { id: 'entertainment', label: 'Entertainment', emoji: '🎡' },
  { id: 'park', label: 'Park & Nature', emoji: '🌿' },
  { id: 'metro', label: 'Metro — Blue Line', emoji: '🚇' },
]
