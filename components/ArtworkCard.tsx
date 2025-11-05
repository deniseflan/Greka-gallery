'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useStore } from '@/lib/store'
import type { Artwork } from '@/lib/types'

interface ArtworkCardProps {
  artwork: Artwork
  showAddToCart?: boolean
}

export default function ArtworkCard({ artwork, showAddToCart = true }: ArtworkCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const addToCart = useStore((state) => state.addToCart)
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = () => {
    setIsAdding(true)
    addToCart({
      id: artwork.id,
      title: artwork.title,
      artist: artwork.artist,
      price: artwork.price,
      image: artwork.image,
      type: artwork.type,
    })

    setTimeout(() => setIsAdding(false), 1000)
  }

  return (
    <div
      className="group card-hover bg-white rounded-lg overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
        <Image
          src={artwork.image}
          alt={artwork.title}
          fill
          className={`object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />

        {/* Type Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-stone-700 rounded-full">
            {artwork.type === 'digital' ? 'Digital NFT' : 'Physical'}
          </span>
        </div>

        {/* Overlay on Hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <p className="text-sm mb-2">{artwork.medium}</p>
            <p className="text-xs opacity-80">{artwork.dimensions}</p>
            <p className="text-xs opacity-80">{artwork.year}</p>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <h3 className="font-serif text-xl text-stone-800 mb-1">
          {artwork.title}
        </h3>
        <p className="text-sm text-stone-600 mb-3">{artwork.artist}</p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-serif text-gold-600">
            ${artwork.price.toLocaleString()}
          </span>

          {showAddToCart && artwork.available && (
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`px-6 py-2 bg-ivory-100 text-stone-700 font-medium text-sm transition-all duration-300 hover:bg-gradient-to-r hover:from-gold-400 hover:to-gold-500 hover:text-white ${
                isAdding ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isAdding ? 'Added!' : 'Add to Cart'}
            </button>
          )}

          {!artwork.available && (
            <span className="text-sm text-red-500 font-medium">
              Sold Out
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
