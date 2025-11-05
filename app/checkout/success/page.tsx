'use client'

import Link from 'next/link'
import { useEffect } from 'react'

export default function CheckoutSuccessPage() {
  useEffect(() => {
    // Confetti or celebration effect could be added here
  }, [])

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center bg-ivory-50">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <div className="bg-white p-12 rounded-lg shadow-2xl">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg
              className="w-12 h-12 text-gold-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          <h1 className="heading-md text-stone-800 mb-4">
            Thank You for Your Purchase!
          </h1>

          <p className="text-xl text-stone-600 mb-8">
            Your order has been successfully processed. You will receive a confirmation email shortly with your order details.
          </p>

          <div className="bg-ivory-50 p-6 rounded-lg mb-8">
            <h2 className="font-serif text-xl text-stone-800 mb-3">
              What&apos;s Next?
            </h2>
            <ul className="space-y-2 text-left text-stone-600">
              <li className="flex items-start">
                <span className="text-gold-500 mr-2">•</span>
                <span>You&apos;ll receive an email confirmation with your order details</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold-500 mr-2">•</span>
                <span>Physical artworks will be carefully packaged and shipped within 3-5 business days</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold-500 mr-2">•</span>
                <span>Digital artworks and NFTs will be delivered to your email within 24 hours</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold-500 mr-2">•</span>
                <span>Our team will contact you if we need any additional information</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="btn-primary">
              Continue Shopping
            </Link>
            <Link href="/" className="btn-secondary">
              Return Home
            </Link>
          </div>

          <div className="mt-8 pt-8 border-t border-stone-200">
            <p className="text-stone-600 mb-4">
              Have questions about your order?
            </p>
            <Link
              href="/contact"
              className="text-gold-600 hover:text-gold-700 font-medium"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
