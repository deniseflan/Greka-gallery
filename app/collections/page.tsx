'use client'

import Image from 'next/image'
import { useState } from 'react'
import AnimatedSection from '@/components/AnimatedSection'
import type { Collection } from '@/lib/types'

export default function CollectionsPage() {
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null)

  const collections: Collection[] = [
    {
      id: '1',
      title: 'Heritage Series',
      description: 'Contemporary interpretations of ancestral patterns and traditional textile techniques, bridging past and present through fiber art.',
      coverImage: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=1200&q=80',
      artworks: ['1', '4', '7'],
      theme: 'Textiles & Tradition',
    },
    {
      id: '2',
      title: 'Digital Greca',
      description: 'NFT collection exploring how blockchain technology preserves and evolves traditional motifs for the digital age through generative algorithms.',
      coverImage: 'https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=1200&q=80',
      artworks: ['2', '5', '8'],
      theme: 'Digital Art & NFTs',
    },
    {
      id: '3',
      title: 'Sacred Geometry',
      description: 'Investigations of geometric patterns found in nature and ancient architecture, rendered in contemporary materials and gold leaf.',
      coverImage: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=1200&q=80',
      artworks: ['3', '6'],
      theme: 'Painting & Sculpture',
    },
  ]

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-ivory-100 to-stone-100 py-20">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="heading-lg text-stone-800 mb-6">
                Curated Collections
              </h1>
              <p className="text-xl text-stone-600">
                Explore thematic series that weave together artistic vision, cultural heritage, and contemporary innovation
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="section-padding bg-ivory-50">
        <div className="container-custom">
          <div className="space-y-16">
            {collections.map((collection, index) => (
              <AnimatedSection key={collection.id} delay={index * 100}>
                <div
                  className="group cursor-pointer"
                  onClick={() => setSelectedCollection(
                    selectedCollection === collection.id ? null : collection.id
                  )}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    {/* Image */}
                    <div className={`relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl ${
                      index % 2 === 1 ? 'lg:order-2' : ''
                    }`}>
                      <Image
                        src={collection.coverImage}
                        alt={collection.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-white text-xl font-serif">
                          {selectedCollection === collection.id ? 'Close' : 'Explore Collection'}
                        </span>
                      </div>
                    </div>

                    {/* Info */}
                    <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className="inline-block px-4 py-1 bg-gold-100 text-gold-700 text-sm font-medium mb-4">
                        {collection.theme}
                      </div>

                      <h2 className="heading-md text-stone-800 mb-4">
                        {collection.title}
                      </h2>

                      <p className="text-lg text-stone-600 leading-relaxed mb-6">
                        {collection.description}
                      </p>

                      <div className="flex items-center gap-4">
                        <button className="btn-primary">
                          View Artworks
                        </button>
                        <span className="text-stone-500">
                          {collection.artworks.length} pieces
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expanded View */}
                  {selectedCollection === collection.id && (
                    <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-6 animate-fade-in">
                      {/* Sample artwork thumbnails */}
                      {[1, 2, 3].map((item) => (
                        <div
                          key={item}
                          className="relative aspect-square rounded-lg overflow-hidden shadow-lg"
                        >
                          <Image
                            src={`https://images.unsplash.com/photo-${
                              1547826039000 + item * 1000000
                            }-bfc35e0f1ea8?w=600&q=80`}
                            alt={`Artwork ${item}`}
                            fill
                            className="object-cover hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {index < collections.length - 1 && (
                  <div className="divider-gold mt-16" />
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
