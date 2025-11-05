# Greka Galería

A minimalist and elegant contemporary art gallery website that bridges ancestral heritage with modern design.

## Features

- 🎨 **Art Shop**: Browse and purchase physical artworks and digital NFTs
- 👨‍🎨 **Artist Profiles**: Discover talented artists and their portfolios
- 📚 **Collections**: Explore curated thematic art series
- ✍️ **Blog**: Read cultural reflections, essays, and interviews
- 🎓 **Workshops**: Register for immersive art learning experiences
- 🛒 **Shopping Cart**: Add items and manage your cart
- 💳 **Secure Payments**: Integrated with Mercado Pago API
- 📱 **Responsive Design**: Optimized for all devices
- ✨ **Smooth Animations**: Parallax scrolling, hover effects, and fade-ins

## Design Philosophy

- **Color Palette**: Warm ivory background, matte gold accents, soft neutral tones
- **Typography**: Cormorant Garamond serif font for elegance
- **Aesthetic**: Luxurious minimalism with wide white spaces
- **Motion**: Smooth parallax effects and subtle animations

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Payments**: Mercado Pago API
- **Fonts**: Google Fonts (Cormorant Garamond, Inter)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Greka-gallery
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables:
```bash
cp .env.example .env.local
```

4. Add your Mercado Pago credentials to `.env.local`:
```env
MERCADOPAGO_ACCESS_TOKEN=your_access_token_here
MERCADOPAGO_PUBLIC_KEY=your_public_key_here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
npm start
```

## Mercado Pago Integration

### Setup

1. Create a [Mercado Pago account](https://www.mercadopago.com/)
2. Get your API credentials from the dashboard
3. Add credentials to your `.env.local` file
4. Uncomment the Mercado Pago integration code in:
   - `/app/checkout/page.tsx`
   - `/app/api/mercadopago/create-preference/route.ts`
   - `/app/api/mercadopago/webhook/route.ts`

### Testing

Mercado Pago provides test credentials for development. Use these to test the payment flow without real transactions.

## Project Structure

```
Greka-gallery/
├── app/
│   ├── about/              # About page
│   ├── api/                # API routes
│   │   └── mercadopago/    # Payment integration
│   ├── artists/            # Artists page
│   ├── blog/               # Blog page
│   ├── checkout/           # Checkout flow
│   ├── collections/        # Collections page
│   ├── contact/            # Contact page
│   ├── shop/               # Shop page
│   ├── workshops/          # Workshops page
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/             # Reusable components
│   ├── AnimatedSection.tsx
│   ├── ArtworkCard.tsx
│   ├── Cart.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   ├── Navigation.tsx
│   └── SectionDivider.tsx
├── lib/
│   ├── store.ts           # Zustand store
│   └── types.ts           # TypeScript types
└── public/                # Static assets

```

## Customization

### Colors

Edit the color palette in `tailwind.config.ts`:

```typescript
colors: {
  ivory: { /* your colors */ },
  gold: { /* your colors */ },
  stone: { /* your colors */ },
}
```

### Fonts

Change fonts in `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
```

### Content

- **Artworks**: Update the sample data in `/app/shop/page.tsx`
- **Artists**: Edit artist profiles in `/app/artists/page.tsx`
- **Blog Posts**: Modify blog content in `/app/blog/page.tsx`
- **Workshops**: Update workshop listings in `/app/workshops/page.tsx`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Other Platforms

The website can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## License

This project is licensed under the MIT License.

## Support

For questions or support, contact: info@grekagaleria.com

## Credits

- Design: Inspired by contemporary minimalist aesthetics
- Icons: SVG icons from Heroicons
- Images: Sample images from Unsplash
