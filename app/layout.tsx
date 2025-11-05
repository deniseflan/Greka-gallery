import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Greka Galería - Memory, Art, and Contemporaneity',
  description: 'Contemporary art and culture gallery bridging ancestral heritage with modern design. Explore artworks, digital NFTs, workshops, and cultural reflections.',
  keywords: ['art gallery', 'contemporary art', 'NFTs', 'workshops', 'cultural heritage', 'greka'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
