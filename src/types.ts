// src/types.ts
export type ProjectType = 'mobile' | 'web' | 'desktop'
export type Localized = string | { en: string; fr?: string; [k: string]: string | undefined }
export type LocalizedList = string[] | { en: string[]; fr?: string[]; [k: string]: string[] | undefined }

export interface LinkSet { demo?: string; company?: string; appstore?: string; playstore?: string; chrome?: string; edge?: string; firefox?: string; }

// You can add optional metadata to media items if you like:
export interface MediaItem {
  type?: 'img' | 'video'
  src: string
  caption?: Localized
  device?: 'phone' | 'tablet' | 'browser' | 'desktop'  // "desktop" will be normalized to "browser"
  w?: number
  h?: number
  poster?: string
}

export interface Project {
  title: Localized | string
  slug: string
  type: ProjectType
  year: number | null
  featured?: boolean
  period?: Localized | string
  desc?: Localized | string
  stack?: string[]
  highlights?: Localized[] | string[]
  roles?: LocalizedList            // <-- NEW
  team?: LocalizedList             // <-- NEW
  achievements?: LocalizedList     // <-- NEW
  cover?: string
  media?: MediaItem[]
  links?: LinkSet
}

export interface Experience {
  company: Localized;
  role: Localized;
  period: Localized;
  type?: 'fulltime' | 'intern' | 'parttime';
  bullets: Localized[];   // each item can be a string or { en, fr }
  stack?: string[];
}
