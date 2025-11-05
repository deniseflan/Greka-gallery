'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useStore } from '@/lib/store'

export default function CheckoutPage() {
  const router = useRouter()
  const cart = useStore((state) => state.cart)
  const getTotalPrice = useStore((state) => state.getTotalPrice())
  const clearCart = useStore((state) => state.clearCart)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  })

  const [isProcessing, setIsProcessing] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    try {
      // In production, this would integrate with Mercado Pago API
      // For now, we'll simulate the payment process

      // Example Mercado Pago integration:
      /*
      const response = await fetch('/api/mercadopago/create-preference', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cart.map(item => ({
            title: item.title,
            unit_price: item.price,
            quantity: item.quantity,
          })),
          payer: {
            name: formData.firstName,
            surname: formData.lastName,
            email: formData.email,
            phone: {
              number: formData.phone,
            },
            address: {
              street_name: formData.address,
              zip_code: formData.zipCode,
            },
          },
        }),
      })

      const preference = await response.json()

      // Redirect to Mercado Pago checkout
      window.location.href = preference.init_point
      */

      // Simulated payment process
      setTimeout(() => {
        setIsProcessing(false)
        clearCart()
        router.push('/checkout/success')
      }, 2000)
    } catch (error) {
      console.error('Payment error:', error)
      setIsProcessing(false)
      alert('There was an error processing your payment. Please try again.')
    }
  }

  if (cart.length === 0 && !isProcessing) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <svg
            className="w-24 h-24 mx-auto text-stone-300 mb-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <h2 className="text-3xl font-serif text-stone-700 mb-4">
            Your cart is empty
          </h2>
          <p className="text-stone-600 mb-8">
            Add some artworks to your cart before checking out
          </p>
          <button
            onClick={() => router.push('/shop')}
            className="btn-primary"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  const subtotal = getTotalPrice
  const shipping = cart.some(item => item.type === 'physical') ? 50 : 0
  const tax = subtotal * 0.1 // 10% tax
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen pt-24 pb-20 bg-ivory-50">
      <div className="container-custom max-w-7xl">
        <h1 className="heading-lg text-stone-800 mb-12 text-center">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Information */}
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-serif text-stone-800 mb-6">
                  Contact Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Information */}
              {cart.some(item => item.type === 'physical') && (
                <div className="bg-white p-8 rounded-lg shadow-md">
                  <h2 className="text-2xl font-serif text-stone-800 mb-6">
                    Shipping Address
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">
                          State / Province *
                        </label>
                        <input
                          type="text"
                          name="state"
                          required
                          value={formData.state}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">
                          ZIP / Postal Code *
                        </label>
                        <input
                          type="text"
                          name="zipCode"
                          required
                          value={formData.zipCode}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">
                          Country *
                        </label>
                        <input
                          type="text"
                          name="country"
                          required
                          value={formData.country}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-stone-300 focus:border-gold-500 focus:outline-none transition-colors duration-200"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Method */}
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-serif text-stone-800 mb-6">
                  Payment Method
                </h2>

                <div className="flex items-center justify-center p-8 border-2 border-dashed border-stone-300 rounded-lg">
                  <div className="text-center">
                    <svg className="w-16 h-16 mx-auto mb-4 text-gold-500" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H3V6h18v12zM5 10h6v2H5zm0 4h6v2H5z"/>
                    </svg>
                    <p className="text-lg font-serif text-stone-700 mb-2">
                      Secure Payment via Mercado Pago
                    </p>
                    <p className="text-sm text-stone-600">
                      You&apos;ll be redirected to complete your payment securely
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full btn-primary text-center text-lg py-4"
              >
                {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-lg shadow-md sticky top-24">
              <h2 className="text-2xl font-serif text-stone-800 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-20 h-20 flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover rounded"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-stone-800 truncate">
                        {item.title}
                      </h3>
                      <p className="text-sm text-stone-600">{item.artist}</p>
                      <p className="text-sm text-stone-600">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-stone-800">
                        ${(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="divider-gold" />

              <div className="space-y-3 py-6">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                {shipping > 0 && (
                  <div className="flex justify-between text-stone-600">
                    <span>Shipping</span>
                    <span>${shipping.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="divider-gold" />

              <div className="flex justify-between items-center pt-6">
                <span className="text-xl font-serif text-stone-800">Total</span>
                <span className="text-3xl font-serif text-gold-600">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
