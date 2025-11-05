'use client'

import { useState } from 'react'
import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import type { BlogPost } from '@/lib/types'

export default function BlogPage() {
  const posts: BlogPost[] = [
    {
      id: '1',
      title: 'The Return to Ancestral Patterns in Contemporary Art',
      excerpt: 'Exploring how modern artists are reimagining traditional motifs and breathing new life into ancient designs through contemporary mediums and techniques.',
      content: '',
      author: 'Elena Martínez',
      date: '2024-11-01',
      image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=1200&q=80',
      category: 'Art Theory',
    },
    {
      id: '2',
      title: 'Digital Heritage: NFTs and Cultural Preservation',
      excerpt: 'How blockchain technology is revolutionizing art ownership and creating new pathways for preserving and sharing cultural heritage in the digital age.',
      content: '',
      author: 'Carlos Mendoza',
      date: '2024-10-28',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&q=80',
      category: 'Technology',
    },
    {
      id: '3',
      title: 'Interview: María Rodríguez on Textile Memory',
      excerpt: 'An intimate conversation with the artist about her process, inspiration, and the role of traditional techniques in contemporary fiber art.',
      content: '',
      author: 'Greka Editorial',
      date: '2024-10-15',
      image: 'https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=1200&q=80',
      category: 'Interview',
    },
    {
      id: '4',
      title: 'Sacred Geometry: Ancient Wisdom in Modern Form',
      excerpt: 'A deep dive into how geometric patterns connect ancient wisdom traditions with contemporary artistic practice.',
      content: '',
      author: 'Dr. Patricia Vega',
      date: '2024-10-05',
      image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=1200&q=80',
      category: 'Art Theory',
    },
    {
      id: '5',
      title: 'Behind the Scenes: Curating a Contemporary Collection',
      excerpt: 'Insights into our curatorial process and what makes a collection cohesive, meaningful, and relevant to today\'s audience.',
      content: '',
      author: 'Greka Editorial',
      date: '2024-09-22',
      image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=1200&q=80',
      category: 'Gallery News',
    },
  ]

  const categories = ['All', 'Art Theory', 'Technology', 'Interview', 'Gallery News']
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredPosts = selectedCategory === 'All'
    ? posts
    : posts.filter(post => post.category === selectedCategory)

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-ivory-100 to-stone-100 py-20">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="heading-lg text-stone-800 mb-6">
                Cultural Reflections
              </h1>
              <p className="text-xl text-stone-600">
                Essays, interviews, and insights from the contemporary art world
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white border-b border-stone-200 sticky top-20 z-40">
        <div className="container-custom py-6">
          <div className="flex gap-4 items-center overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 whitespace-nowrap text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-gold-500 text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {filteredPosts.length > 0 && (
        <section className="section-padding bg-ivory-50">
          <div className="container-custom">
            <AnimatedSection>
              <div className="max-w-5xl mx-auto">
                <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl mb-8">
                  <Image
                    src={filteredPosts[0].image}
                    alt={filteredPosts[0].title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
                    <div className="inline-block px-4 py-1 bg-gold-500 text-white text-sm font-medium mb-4">
                      Featured
                    </div>
                    <h2 className="heading-md mb-4">
                      {filteredPosts[0].title}
                    </h2>
                    <p className="text-xl mb-6 max-w-3xl">
                      {filteredPosts[0].excerpt}
                    </p>
                    <div className="flex items-center gap-6 text-sm">
                      <span>{filteredPosts[0].author}</span>
                      <span>•</span>
                      <span>{new Date(filteredPosts[0].date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</span>
                      <span>•</span>
                      <span>{filteredPosts[0].category}</span>
                    </div>
                    <button className="mt-6 btn-primary">
                      Read Article
                    </button>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post, index) => (
              <AnimatedSection key={post.id} delay={index * 100}>
                <article className="bg-ivory-50 rounded-lg overflow-hidden shadow-lg card-hover">
                  <div className="relative h-64">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="p-6">
                    <div className="inline-block px-3 py-1 bg-gold-100 text-gold-700 text-xs font-medium mb-3">
                      {post.category}
                    </div>

                    <h3 className="font-serif text-2xl text-stone-800 mb-3 line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-stone-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-sm text-stone-500 mb-4">
                      <span>{post.author}</span>
                      <span>{new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}</span>
                    </div>

                    <button className="text-gold-600 hover:text-gold-700 font-medium">
                      Read More →
                    </button>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
