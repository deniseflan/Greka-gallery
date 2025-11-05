import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCFA',
          100: '#FBF9F5',
          200: '#F8F5EE',
          300: '#F5F0E6',
          400: '#F0E9D9',
          500: '#EBE2CC',
        },
        gold: {
          100: '#F5E6D3',
          200: '#E6D4B8',
          300: '#D4B896',
          400: '#C29D6F',
          500: '#B08749',
          600: '#9E7133',
          700: '#7D5A28',
          800: '#5C431E',
        },
        stone: {
          100: '#E8E6E3',
          200: '#D1CEC9',
          300: '#BAB5AF',
          400: '#A39D95',
          500: '#8C857B',
          600: '#756D61',
          700: '#5E5547',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}
export default config
