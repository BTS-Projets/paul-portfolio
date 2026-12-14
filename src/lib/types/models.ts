import type { AssetPath, Path } from '$app/types'

export interface Experience {
  id: string
  organization: string
  title: string
  location?: string
  period: string
  duration?: string
  context?: string
  summary: string
  focusAreas: string[]
  technologies: string[]
  detailPath?: Extract<Path, `experiences/${string}`>
  galleryPath?: Extract<Path, `experiences/${string}`>
}

export interface GalleryMedia {
  id: string
  kind: 'photo' | 'video'
  title: string
  description: string
  date: string
  src: AssetPath
  preview: AssetPath
  large: AssetPath
  largeWidth: number
  width: number
  height: number
}

export interface Education {
  id: string
  title: string
  institution?: string
  period: string
  description?: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface WatchEntry {
  id: string
  date: string
  title: string
  sourceName: string
  sourceUrl: string
  category: string
  collectedWith: string
  summary: string
  impact?: string
}

export interface WatchTool {
  name: string
  url: string
  advantage: string
  limitation: string
}

export interface WatchConfig {
  topic?: string
  question?: string
  method?: string
  tools: WatchTool[]
  keywords: string[]
  synthesis?: string
}

export interface SocialLink {
  label: string
  url: string
  icon?: 'github' | 'linkedin'
}

export interface Profile {
  name: string
  currentEducation: string
  option: string
  period: string
  introduction: string
  about: string[]
  email?: string
  website: string
  socialLinks: SocialLink[]
  professionalGoal?: string
}
