export interface Artwork {
  id: string
  title: string
  artist: string
  artistId: string
  price: number
  image: string
  description: string
  medium: string
  dimensions: string
  year: number
  type: 'physical' | 'digital'
  collection?: string
  available: boolean
}

export interface Artist {
  id: string
  name: string
  bio: string
  portrait: string
  portfolioImages: string[]
  exhibitions: string[]
  social: {
    instagram?: string
    website?: string
    twitter?: string
  }
}

export interface Collection {
  id: string
  title: string
  description: string
  coverImage: string
  artworks: string[]
  theme: string
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  image: string
  category: string
}

export interface Workshop {
  id: string
  title: string
  description: string
  instructor: string
  instructorBio: string
  date: string
  duration: string
  price: number
  maxParticipants: number
  currentParticipants: number
  image: string
  materials: string[]
}
