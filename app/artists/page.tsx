'use client'

import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import type { Artist } from '@/lib/types'

export default function ArtistsPage() {
  const artists: Artist[] = [
    {
      id: '1',
      name: 'María Rodríguez',
      bio: 'María explores the intersection of traditional textile techniques and contemporary art. Her work celebrates ancestral patterns while pushing the boundaries of fiber art. With over 15 years of experience, she has exhibited internationally and teaches workshops on sustainable textile practices.',
      portrait: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80',
      portfolioImages: [
        'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80',
        'https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=800&q=80',
        'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80',
      ],
      exhibitions: [
        'Venice Biennale 2023',
        'Art Basel Miami 2024',
        'MOMA Latin American Contemporary',
      ],
      social: {
        instagram: '@maria.rodriguez.art',
        website: 'www.mariarodriguezart.com',
      },
    },
    {
      id: '2',
      name: 'Carlos Mendoza',
      bio: 'A digital pioneer, Carlos merges algorithmic art with cultural heritage. His NFT collections explore how blockchain technology can preserve and evolve traditional motifs for the digital age. He codes his own generative art systems and has been featured in major digital art platforms.',
      portrait: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
      portfolioImages: [
        'https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=800&q=80',
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
        'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=800&q=80',
      ],
      exhibitions: [
        'Digital Art Summit 2024',
        'NFT NYC 2023',
        'Art Blocks Curated',
      ],
      social: {
        instagram: '@carlos.crypto.art',
        website: 'www.carlosmendoza.digital',
        twitter: '@carlosmendoza',
      },
    },
    {
      id: '3',
      name: 'Ana Silva',
      bio: 'Ana works across painting, sculpture, and installation. Her practice investigates sacred geometry and its manifestation in both natural and human-made forms. Using traditional materials like gold leaf alongside contemporary mediums, she creates contemplative works that invite viewers to pause and reflect.',
      portrait: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80',
      portfolioImages: [
        'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80',
        'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80',
        'https://images.unsplash.com/photo-1579541814924-49fef17c5be5?w=800&q=80',
      ],
      exhibitions: [
        'Whitney Biennial 2024',
        'Tate Modern Contemporary',
        'Guggenheim Emerging Artists',
      ],
      social: {
        instagram: '@ana.silva.studio',
        website: 'www.anasilvaart.com',
      },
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
                Our Artists
              </h1>
              <p className="text-xl text-stone-600">
                Meet the visionary creators shaping contemporary art through their unique perspectives and masterful techniques
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Artists */}
      <section className="section-padding bg-ivory-50">
        <div className="container-custom space-y-32">
          {artists.map((artist, index) => (
            <AnimatedSection key={artist.id} delay={index * 100}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}>
                {/* Portrait */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
                    <Image
                      src={artist.portrait}
                      alt={artist.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Info */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h2 className="heading-md text-stone-800 mb-4">
                    {artist.name}
                  </h2>

                  <p className="text-lg text-stone-600 leading-relaxed mb-6">
                    {artist.bio}
                  </p>

                  {/* Exhibitions */}
                  <div className="mb-6">
                    <h3 className="text-lg font-serif text-gold-600 mb-3">
                      Notable Exhibitions
                    </h3>
                    <ul className="space-y-2">
                      {artist.exhibitions.map((exhibition) => (
                        <li
                          key={exhibition}
                          className="text-stone-600 flex items-start"
                        >
                          <span className="text-gold-500 mr-2">•</span>
                          {exhibition}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-4 mb-8">
                    {artist.social.instagram && (
                      <a
                        href={`https://instagram.com/${artist.social.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-600 hover:text-gold-600 transition-colors duration-200"
                      >
                        <span className="sr-only">Instagram</span>
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                          <path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                      </a>
                    )}
                    {artist.social.website && (
                      <a
                        href={`https://${artist.social.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-600 hover:text-gold-600 transition-colors duration-200"
                      >
                        <span className="sr-only">Website</span>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                      </a>
                    )}
                  </div>

                  {/* Portfolio Gallery */}
                  <div className="grid grid-cols-3 gap-4">
                    {artist.portfolioImages.map((image, imgIndex) => (
                      <div
                        key={imgIndex}
                        className="relative aspect-square rounded overflow-hidden group cursor-pointer"
                      >
                        <Image
                          src={image}
                          alt={`${artist.name} portfolio ${imgIndex + 1}`}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    ))}
                  </div>

                  <button className="mt-6 btn-primary">
                    View Full Portfolio
                  </button>
                </div>
              </div>

              {index < artists.length - 1 && (
                <div className="divider-gold mt-32" />
              )}
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  )
}
