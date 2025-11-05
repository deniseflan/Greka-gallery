'use client'

import { useEffect, useRef, useState } from 'react'

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  animation?: 'fade-in' | 'slide-up' | 'slide-left' | 'slide-right'
  delay?: number
}

export default function AnimatedSection({
  children,
  className = '',
  animation = 'fade-in',
  delay = 0,
}: AnimatedSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, delay)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [delay])

  const getAnimationClass = () => {
    if (!isVisible) {
      return 'opacity-0'
    }

    switch (animation) {
      case 'fade-in':
        return 'animate-fade-in'
      case 'slide-up':
        return 'animate-slide-up'
      case 'slide-left':
        return 'opacity-100 transition-all duration-700 ease-out'
      case 'slide-right':
        return 'opacity-100 transition-all duration-700 ease-out'
      default:
        return 'animate-fade-in'
    }
  }

  return (
    <div ref={sectionRef} className={`${getAnimationClass()} ${className}`}>
      {children}
    </div>
  )
}
