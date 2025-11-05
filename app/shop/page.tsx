'use client'

import { useState } from 'react'
import AnimatedSection from '@/components/AnimatedSection'
import ArtworkCard from '@/components/ArtworkCard'
import type { Artwork } from '@/lib/types'

export default function ShopPage() {
  const [filter, setFilter] = useState<'all' | 'physical' | 'digital'>('all')
  const [priceRange, setPriceRange] = useState<'all' | 'under1000' | '1000-3000' | 'over3000'>('all')

  // Sample artwork data - in production, this would come from a database
  const artworks: Artwork[] = [
    {
      id: '1',
      title: 'Ancestral Echoes',
      artist: 'María Rodríguez',
      artistId: '1',
      price: 2800,
      image: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80',
      description: 'A contemporary interpretation of ancestral patterns',
      medium: 'Mixed Media on Canvas',
      dimensions: '36" x 48"',
      year: 2024,
      type: 'physical',
      collection: 'Heritage Series',
      available: true,
    },
    {
      id: '2',
      title: 'Digital Greca #001',
      artist: 'Carlos Mendoza',
      artistId: '2',
      price: 850,
      image: 'https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=800&q=80',
      description: 'First in the Digital Greca NFT series',
      medium: 'Digital Art / NFT',
      dimensions: '4096 x 4096 px',
      year: 2024,
      type: 'digital',
      collection: 'Digital Greca',
      available: true,
    },
    {
      id: '3',
      title: 'Golden Labyrinth',
      artist: 'Ana Silva',
      artistId: '3',
      price: 3200,
      image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80',
      description: 'Exploration of sacred geometry',
      medium: 'Acrylic and Gold Leaf',
      dimensions: '40" x 40"',
      year: 2024,
      type: 'physical',
      collection: 'Sacred Geometry',
      available: true,
    },
    {
      id: '4',
      title: 'Textile Memory',
      artist: 'María Rodríguez',
      artistId: '1',
      price: 1800,
      image: 'https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=800&q=80',
      description: 'Traditional weaving meets contemporary art',
      medium: 'Textile Art',
      dimensions: '30" x 40"',
      year: 2024,
      type: 'physical',
      collection: 'Heritage Series',
      available: true,
    },
    {
      id: '5',
      title: 'Quantum Patterns',
      artist: 'Carlos Mendoza',
      artistId: '2',
      price: 1200,
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
      description: 'Algorithmic art exploring ancient motifs',
      medium: 'Digital Art / NFT',
      dimensions: '3840 x 3840 px',
      year: 2024,
      type: 'digital',
      collection: 'Digital Greca',
      available: true,
    },
    {
      id: '6',
      title: 'Ceramic Constellation',
      artist: 'Ana Silva',
      artistId: '3',
      price: 2400,
      image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80',
      description: 'Hand-crafted ceramic installation',
      medium: 'Ceramic Sculpture',
      dimensions: '24" x 24" x 12"',
      year: 2024,
      type: 'physical',
      collection: 'Earth Elements',
      available: true,
    },
    {
      id: '7',
      title: 'Desert Dreams',
      artist: 'María Rodríguez',
      artistId: '1',
      price: 3500,
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80',
      description: 'Large-scale textile installation',
      medium: 'Mixed Fiber',
      dimensions: '72" x 48"',
      year: 2024,
      type: 'physical',
      collection: 'Heritage Series',
      available: true,
    },
    {
      id: '8',
      title: 'Meta Greca #042',
      artist: 'Carlos Mendoza',
      artistId: '2',
      price: 650,
      image: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=800&q=80',
      description: 'Limited edition digital collectible',
      medium: 'Digital Art / NFT',
      dimensions: '2160 x 2160 px',
      year: 2024,
      type: 'digital',
      collection: 'Digital Greca',
      available: true,
    },
  ]

  const filteredArtworks = artworks.filter((artwork) => {
    const typeMatch = filter === 'all' || artwork.type === filter

    let priceMatch = true
    if (priceRange === 'under1000') {
      priceMatch = artwork.price < 1000
    } else if (priceRange === '1000-3000') {
      priceMatch = artwork.price >= 1000 && artwork.price <= 3000
    } else if (priceRange === 'over3000') {
      priceMatch = artwork.price > 3000
    }

    return typeMatch && priceMatch
  })

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-ivory-100 to-stone-100 py-20">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="heading-lg text-stone-800 mb-6">
                Art Gallery & Shop
              </h1>
              <p className="text-xl text-stone-600">
                Discover unique contemporary artworks that bridge ancestral heritage with modern design
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-stone-200 sticky top-20 z-40 shadow-sm">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Type Filter */}
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-sm font-medium text-stone-700">Type:</span>
              {[
                { value: 'all', label: 'All' },
                { value: 'physical', label: 'Physical' },
                { value: 'digital', label: 'Digital NFTs' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFilter(option.value as any)}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    filter === option.value
                      ? 'bg-gold-500 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {/* Price Filter */}
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-sm font-medium text-stone-700">Price:</span>
              {[
                { value: 'all', label: 'All' },
                { value: 'under1000', label: 'Under $1,000' },
                { value: '1000-3000', label: '$1,000 - $3,000' },
                { value: 'over3000', label: 'Over $3,000' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setPriceRange(option.value as any)}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    priceRange === option.value
                      ? 'bg-gold-500 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {/* Results Count */}
            <div className="text-sm text-stone-600">
              {filteredArtworks.length} {filteredArtworks.length === 1 ? 'artwork' : 'artworks'}
            </div>
          </div>
        </div>
      </section>

      {/* Artworks Grid */}
      <section className="section-padding bg-ivory-50">
        <div className="container-custom">
          {filteredArtworks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredArtworks.map((artwork, index) => (
                <AnimatedSection key={artwork.id} delay={index * 50}>
                  <ArtworkCard artwork={artwork} />
                </AnimatedSection>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <svg
                className="w-24 h-24 mx-auto text-stone-300 mb-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <h3 className="text-2xl font-serif text-stone-700 mb-2">
                No artworks found
              </h3>
              <p className="text-stone-600">
                Try adjusting your filters to see more results
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
