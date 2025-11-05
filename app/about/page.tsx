'use client'

import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import SectionDivider from '@/components/SectionDivider'

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=1920&q=80"
            alt="Greka Galería"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30" />
        </div>

        <div className="relative z-10 text-center text-white px-6">
          <AnimatedSection>
            <h1 className="heading-xl mb-6">
              Memory, Art, and Contemporaneity
            </h1>
            <p className="text-2xl font-light max-w-3xl mx-auto">
              Bridging ancestral heritage with modern design
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-ivory-50 greca-pattern">
        <div className="container-custom max-w-4xl">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="heading-lg text-stone-800 mb-6">
                Our Philosophy
              </h2>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="prose prose-lg mx-auto">
              <p className="text-xl text-stone-700 leading-relaxed mb-6 font-serif">
                Greka Galería stands at the intersection of memory and innovation, where ancient patterns meet contemporary expression. Our name derives from the &quot;greca&quot; — the geometric motif found throughout ancestral art, representing continuity, connection, and the eternal return.
              </p>

              <p className="text-lg text-stone-600 leading-relaxed mb-6">
                We believe that contemporary art gains depth and resonance when it acknowledges its roots. Our gallery champions artists who honor traditional techniques while fearlessly exploring new mediums, from handwoven textiles to blockchain-based NFTs.
              </p>

              <p className="text-lg text-stone-600 leading-relaxed mb-6">
                In an age of rapid digital transformation, we seek to preserve cultural memory while embracing technological innovation. Every artwork in our collection tells a story that bridges past and present, local and global, physical and digital.
              </p>

              <p className="text-lg text-stone-600 leading-relaxed">
                Through exhibitions, workshops, and community engagement, we create spaces where diverse perspectives converge, where tradition informs innovation, and where art becomes a living conversation between generations.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <SectionDivider />

      {/* Mission & Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <h2 className="heading-lg text-center text-stone-800 mb-16">
              Our Values
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: 'Cultural Heritage',
                description: 'Honoring ancestral knowledge and traditional techniques while making them accessible to contemporary audiences.',
                icon: '🏛️',
              },
              {
                title: 'Innovation',
                description: 'Embracing new technologies and mediums to expand the possibilities of artistic expression and cultural preservation.',
                icon: '💡',
              },
              {
                title: 'Community',
                description: 'Building connections between artists, collectors, and art lovers through education, collaboration, and shared experiences.',
                icon: '🤝',
              },
            ].map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 200}>
                <div className="text-center">
                  <div className="text-6xl mb-6">{value.icon}</div>
                  <h3 className="text-2xl font-serif text-stone-800 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Founder's Story */}
      <section className="section-padding bg-stone-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <AnimatedSection>
              <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
                  alt="Founder"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div>
                <h2 className="heading-md text-stone-800 mb-6">
                  Founder&apos;s Vision
                </h2>

                <p className="text-lg text-stone-600 leading-relaxed mb-4">
                  &quot;I founded Greka Galería with a simple yet profound question: How do we honor our past while building our future?&quot;
                </p>

                <p className="text-lg text-stone-600 leading-relaxed mb-4">
                  Growing up surrounded by traditional crafts and witnessing the digital revolution, I saw an opportunity to create bridges rather than barriers. Art has always been humanity&apos;s way of processing change, preserving memory, and imagining possibility.
                </p>

                <p className="text-lg text-stone-600 leading-relaxed mb-4">
                  Greka Galería is my answer to that question — a space where the golden threads of tradition weave through the digital age, where every artwork carries forward the wisdom of ancestors while speaking to the dreams of tomorrow.
                </p>

                <p className="text-xl font-serif text-stone-800 mt-6">
                  — Isabella Cortés, Founder & Curator
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Visit Us CTA */}
      <section className="section-padding bg-gradient-to-br from-gold-500 to-gold-600">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center text-white max-w-3xl mx-auto">
              <h2 className="heading-md mb-6">
                Experience Art in Person
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Visit our gallery to experience the full depth and texture of contemporary art
              </p>
              <a href="/contact" className="btn-primary inline-block bg-white text-gold-600 hover:bg-ivory-100">
                Plan Your Visit
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
