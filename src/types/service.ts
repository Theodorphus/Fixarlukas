export interface FAQ {
  question: string
  answer: string
}

export interface KeyPoint {
  title: string
  description: string
}

export interface ServiceData {
  slug: string
  title: string
  seoTitle: string
  seoDescription: string
  heroTagline: string
  description: string
  included: string[]
  rutEligible: boolean
  ecoFriendly: boolean
  /** OG-/delningsbild (social media). */
  imageSrc: string
  /** Foto som visas på sidan (hero, kort). Skild från OG-bilden. */
  photoSrc?: string
  keyPoints?: KeyPoint[]
  faq?: FAQ[]
}
