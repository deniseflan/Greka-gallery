'use client'

import Image from 'next/image'
import { useState } from 'react'
import AnimatedSection from '@/components/AnimatedSection'
import type { Workshop } from '@/lib/types'

export default function WorkshopsPage() {
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null)

  const workshops: Workshop[] = [
    {
      id: '1',
      title: 'Traditional Textile Techniques',
      description: 'Learn ancestral weaving methods and contemporary applications in this hands-on workshop. Perfect for beginners and experienced artists looking to expand their fiber art practice.',
      instructor: 'María Rodríguez',
      instructorBio: 'Award-winning textile artist with 15+ years of experience',
      date: '2024-12-15',
      duration: '3 hours',
      price: 150,
      maxParticipants: 12,
      currentParticipants: 8,
      image: 'https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=1200&q=80',
      materials: ['Loom (provided)', 'Yarn samples', 'Pattern guides', 'Take-home kit'],
    },
    {
      id: '2',
      title: 'Digital Art & NFT Creation',
      description: 'Dive into the world of digital art and learn how to create, mint, and sell your own NFT collection. Covers design software, blockchain basics, and market strategies.',
      instructor: 'Carlos Mendoza',
      instructorBio: 'Digital artist and blockchain pioneer',
      date: '2024-12-20',
      duration: '4 hours',
      price: 200,
      maxParticipants: 15,
      currentParticipants: 12,
      image: 'https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=1200&q=80',
      materials: ['Laptop (bring your own)', 'Digital wallet setup guide', 'NFT marketplace accounts', 'Resource pack'],
    },
    {
      id: '3',
      title: 'Gold Leaf Gilding Techniques',
      description: 'Master the ancient art of gold leaf application in contemporary painting. Learn preparation, adhesion, and finishing techniques used by master craftsmen.',
      instructor: 'Ana Silva',
      instructorBio: 'Contemporary painter specializing in mixed media',
      date: '2025-01-10',
      duration: '3.5 hours',
      price: 180,
      maxParticipants: 10,
      currentParticipants: 5,
      image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=1200&q=80',
      materials: ['Gold leaf sheets', 'Adhesive & tools', 'Canvas boards', 'Protective equipment'],
    },
  ]

  const handleRegister = (workshop: Workshop) => {
    setSelectedWorkshop(workshop)
  }

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-ivory-100 to-stone-100 py-20">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="heading-lg text-stone-800 mb-6">
                Workshops & Events
              </h1>
              <p className="text-xl text-stone-600">
                Immersive learning experiences with master artists, exploring traditional and contemporary techniques
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Workshops Grid */}
      <section className="section-padding bg-ivory-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {workshops.map((workshop, index) => (
              <AnimatedSection key={workshop.id} delay={index * 100}>
                <div className="bg-white rounded-lg overflow-hidden shadow-xl card-hover">
                  <div className="relative h-64">
                    <Image
                      src={workshop.image}
                      alt={workshop.title}
                      fill
                      className="object-cover"
                    />

                    {/* Spots Available Badge */}
                    <div className="absolute top-4 right-4">
                      <div className="px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full">
                        <span className="text-sm font-medium text-stone-700">
                          {workshop.maxParticipants - workshop.currentParticipants} spots left
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className="heading-sm text-stone-800 mb-3">
                      {workshop.title}
                    </h3>

                    <p className="text-stone-600 mb-6 leading-relaxed">
                      {workshop.description}
                    </p>

                    {/* Instructor */}
                    <div className="mb-6">
                      <p className="text-sm font-medium text-gold-600 mb-1">
                        Instructor
                      </p>
                      <p className="text-stone-800">{workshop.instructor}</p>
                      <p className="text-sm text-stone-600">{workshop.instructorBio}</p>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <p className="text-sm font-medium text-gold-600 mb-1">Date</p>
                        <p className="text-stone-800">
                          {new Date(workshop.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gold-600 mb-1">Duration</p>
                        <p className="text-stone-800">{workshop.duration}</p>
                      </div>
                    </div>

                    {/* Materials */}
                    <div className="mb-6">
                      <p className="text-sm font-medium text-gold-600 mb-2">
                        Included Materials
                      </p>
                      <ul className="space-y-1">
                        {workshop.materials.map((material, idx) => (
                          <li key={idx} className="text-sm text-stone-600 flex items-start">
                            <span className="text-gold-500 mr-2">•</span>
                            {material}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price & Register */}
                    <div className="flex items-center justify-between pt-6 border-t border-stone-200">
                      <div>
                        <p className="text-sm text-stone-600">Price</p>
                        <p className="text-3xl font-serif text-gold-600">
                          ${workshop.price}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRegister(workshop)}
                        className="btn-primary"
                        disabled={workshop.currentParticipants >= workshop.maxParticipants}
                      >
                        {workshop.currentParticipants >= workshop.maxParticipants
                          ? 'Sold Out'
                          : 'Register Now'}
                      </button>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Modal */}
      {selectedWorkshop && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-50 animate-fade-in"
            onClick={() => setSelectedWorkshop(null)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slide-up">
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="heading-sm text-stone-800">
                    Register for Workshop
                  </h2>
                  <button
                    onClick={() => setSelectedWorkshop(null)}
                    className="text-stone-400 hover:text-stone-600"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-serif text-stone-800">
                    {selectedWorkshop.title}
                  </h3>

                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Experience Level
                      </label>
                      <select
                        className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                      >
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Advanced</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Special Requests or Dietary Restrictions
                      </label>
                      <textarea
                        rows={3}
                        className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                      />
                    </div>

                    <div className="border-t border-stone-200 pt-6 mt-6">
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-lg font-serif text-stone-700">Total</span>
                        <span className="text-3xl font-serif text-gold-600">
                          ${selectedWorkshop.price}
                        </span>
                      </div>

                      <button
                        type="submit"
                        className="w-full btn-primary text-center"
                      >
                        Proceed to Payment
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
