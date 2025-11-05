import Link from 'next/link'
import Logo from './Logo'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-stone-700 text-ivory-100 greca-pattern">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Logo className="w-10 h-10" fill="#D4B896" />
              <div>
                <h3 className="text-lg font-serif text-gold-300">
                  Greka Galería
                </h3>
                <p className="text-xs text-stone-300 tracking-widest uppercase">
                  Contemporary Art
                </p>
              </div>
            </div>
            <p className="text-sm text-stone-300 leading-relaxed">
              Bridging ancestral heritage with modern design through contemporary art and culture.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-gold-300 uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2">
              {['Shop', 'Artists', 'Collections', 'Blog'].map((link) => (
                <li key={link}>
                  <Link
                    href={`/${link.toLowerCase()}`}
                    className="text-sm text-stone-300 hover:text-gold-300 transition-colors duration-200"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Learn */}
          <div>
            <h4 className="text-sm font-semibold text-gold-300 uppercase tracking-wider mb-4">
              Visit & Learn
            </h4>
            <ul className="space-y-2">
              {['Workshops', 'About', 'Contact', 'FAQ'].map((link) => (
                <li key={link}>
                  <Link
                    href={`/${link.toLowerCase()}`}
                    className="text-sm text-stone-300 hover:text-gold-300 transition-colors duration-200"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold text-gold-300 uppercase tracking-wider mb-4">
              Stay Connected
            </h4>
            <p className="text-sm text-stone-300 mb-4">
              Subscribe to our newsletter for exhibitions and events.
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2 bg-stone-600 text-ivory-100 placeholder-stone-400 border border-stone-500 focus:outline-none focus:border-gold-500 transition-colors duration-200"
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-gold-600 hover:bg-gold-500 text-white font-medium transition-colors duration-200"
              >
                Subscribe
              </button>
            </form>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              {['instagram', 'facebook', 'twitter'].map((social) => (
                <a
                  key={social}
                  href={`https://${social}.com/grekagaleria`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-300 hover:text-gold-300 transition-colors duration-200"
                >
                  <span className="sr-only">{social}</span>
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-gold opacity-30 my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-stone-400">
          <p>&copy; {currentYear} Greka Galería. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link
              href="/privacy"
              className="hover:text-gold-300 transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-gold-300 transition-colors duration-200"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
