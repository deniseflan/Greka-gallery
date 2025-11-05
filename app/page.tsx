'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import AnimatedSection from '@/components/AnimatedSection'
import SectionDivider from '@/components/SectionDivider'
import ArtworkCard from '@/components/ArtworkCard'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'physical' | 'digital' | 'workshops'>('physical')
  const [parallaxOffset, setParallaxOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setParallaxOffset(window.scrollY * 0.5)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Sample data - in production, this would come from a database or CMS
  const featuredArtworks = [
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
      type: 'physical' as const,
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
      type: 'digital' as const,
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
      type: 'physical' as const,
      available: true,
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background with Parallax */}
        <div
          className="absolute inset-0 z-0"
          style={{ transform: `translateY(${parallaxOffset}px)` }}
        >
          <Image
            src="https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=1920&q=80"
            alt="Gallery Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-ivory-50" />
        </div>

        {/* Gold Shimmer Effect */}
        <div className="absolute inset-0 gold-shimmer opacity-30 z-10" />

        {/* Content */}
        <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
          <AnimatedSection animation="fade-in">
            <h1 className="heading-xl text-white mb-6 drop-shadow-2xl">
              Memory, Art, and Contemporaneity
            </h1>
          </AnimatedSection>

          <AnimatedSection animation="slide-up" delay={300}>
            <p className="text-xl md:text-2xl text-ivory-100 mb-12 font-light max-w-3xl mx-auto drop-shadow-lg">
              Bridging ancestral heritage with modern design through contemporary art
            </p>
          </AnimatedSection>

          <AnimatedSection animation="slide-up" delay={600}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/shop" className="btn-primary">
                Explore the Gallery
              </Link>
              <Link href="/about" className="btn-secondary bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-stone-700">
                Our Philosophy
              </Link>
            </div>
          </AnimatedSection>

          {/* Scroll Indicator */}
          <AnimatedSection animation="fade-in" delay={900}>
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
              <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="section-padding bg-ivory-50">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="heading-lg text-stone-800 mb-4">
                Discover Art
              </h2>
              <p className="text-lg text-stone-600 max-w-2xl mx-auto">
                Explore our curated collection of physical artworks, digital NFTs, and immersive workshops
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="flex justify-center gap-4 mb-12 flex-wrap">
              {[
                { id: 'physical', label: 'Physical Art' },
                { id: 'digital', label: 'Digital NFTs' },
                { id: 'workshops', label: 'Workshops' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-8 py-3 font-medium tracking-wide transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-gold-400 to-gold-500 text-white shadow-lg'
                      : 'bg-white text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Featured Artworks */}
          {activeTab !== 'workshops' && (
            <AnimatedSection delay={400}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredArtworks
                  .filter((art) => art.type === activeTab)
                  .map((artwork) => (
                    <ArtworkCard key={artwork.id} artwork={artwork} />
                  ))}
              </div>
            </AnimatedSection>
          )}

          {/* Workshops CTA */}
          {activeTab === 'workshops' && (
            <AnimatedSection delay={400}>
              <div className="max-w-3xl mx-auto text-center">
                <div className="bg-white p-12 rounded-lg shadow-xl">
                  <h3 className="heading-sm text-stone-800 mb-4">
                    Immersive Art Workshops
                  </h3>
                  <p className="text-lg text-stone-600 mb-8">
                    Join our expert instructors for hands-on workshops exploring traditional and contemporary art techniques
                  </p>
                  <Link href="/workshops" className="btn-primary inline-block">
                    View All Workshops
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>

      <SectionDivider />

      {/* Featured Artists */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="heading-lg text-stone-800 mb-4">
                Featured Artists
              </h2>
              <p className="text-lg text-stone-600 max-w-2xl mx-auto">
                Meet the visionary artists shaping our contemporary collection
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'María Rodríguez',
                specialty: 'Mixed Media & Textiles',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
              },
              {
                name: 'Carlos Mendoza',
                specialty: 'Digital Art & NFTs',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
              },
              {
                name: 'Ana Silva',
                specialty: 'Contemporary Painting',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
              },
            ].map((artist, index) => (
              <AnimatedSection key={artist.name} delay={index * 200}>
                <div className="group cursor-pointer">
                  <div className="relative aspect-square overflow-hidden rounded-lg mb-4">
                    <Image
                      src={artist.image}
                      alt={artist.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="font-serif text-2xl text-stone-800 mb-2">
                    {artist.name}
                  </h3>
                  <p className="text-stone-600">{artist.specialty}</p>
                  <Link
                    href="/artists"
                    className="inline-block mt-4 text-gold-600 hover:text-gold-700 font-medium"
                  >
                    View Portfolio →
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Latest from Blog */}
      <section className="section-padding bg-stone-50 greca-pattern">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="heading-lg text-stone-800 mb-4">
                Cultural Reflections
              </h2>
              <p className="text-lg text-stone-600 max-w-2xl mx-auto">
                Essays, interviews, and insights from the contemporary art world
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'The Return to Ancestral Patterns',
                excerpt: 'Exploring how contemporary artists are reimagining traditional motifs',
                image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=800&q=80',
                date: 'November 2024',
              },
              {
                title: 'Digital Heritage: NFTs and Cultural Preservation',
                excerpt: 'How blockchain technology is revolutionizing art ownership and accessibility',
                image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
                date: 'October 2024',
              },
            ].map((post, index) => (
              <AnimatedSection key={post.title} delay={index * 200}>
                <div className="bg-white rounded-lg overflow-hidden shadow-lg card-hover">
                  <div className="relative h-64">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <p className="text-sm text-gold-600 mb-2">{post.date}</p>
                    <h3 className="font-serif text-2xl text-stone-800 mb-3">
                      {post.title}
                    </h3>
                    <p className="text-stone-600 mb-6">{post.excerpt}</p>
                    <Link
                      href="/blog"
                      className="text-gold-600 hover:text-gold-700 font-medium"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-gradient-to-br from-gold-500 to-gold-600">
        <div className="container-custom">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center text-white">
              <h2 className="heading-md mb-6">
                Stay Connected with Greka
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Subscribe for exclusive previews, exhibition announcements, and cultural insights
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 text-stone-800 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-white text-gold-600 font-medium hover:bg-ivory-100 transition-colors duration-300"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
