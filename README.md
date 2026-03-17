# AuraVenues — Premium Event Hall Platform

A visually stunning, production-ready frontend built with **Next.js 14**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
auravenues/
├── app/
│   ├── page.tsx              # Home page (Hero, Featured Halls, Why Us)
│   ├── halls/
│   │   ├── page.tsx          # Halls listing with sidebar filters
│   │   └── [id]/page.tsx     # Hall detail with bento gallery + generateStaticParams()
│   ├── contact/page.tsx      # Split-screen contact form
│   ├── layout.tsx            # Root layout with Navbar + Footer
│   └── globals.css           # Global styles + CSS variables
├── components/
│   ├── Navbar.tsx            # Transparent-to-glass scroll Navbar
│   ├── Footer.tsx            # Full footer with links
│   ├── HallCard.tsx          # Reusable hall card with glass footer
│   └── PageTransition.tsx    # Framer Motion page transitions
├── constants/
│   └── halls.ts              # Hall data (6 venues)
└── public/
    └── images/               # Placeholder images
        ├── marriage.png
        ├── birthday.png
        └── party.png
```

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `aura-black` | `#080808` | Page background |
| `aura-charcoal` | `#111114` | Footer |
| `aura-card` | `#1c1c22` | Cards |
| `aura-amber` | `#e8a04a` | Primary accent |
| `aura-gold` | `#f5c842` | CTA gradient |
| `aura-cream` | `#f5ede0` | Body text |
| `aura-muted` | `#8888a0` | Muted text |

## ✨ Features

- **Static Export Ready** (`output: 'export'` in `next.config.mjs`)
- **generateStaticParams()** for all 6 dynamic hall routes
- **Parallax Hero** with Framer Motion
- **Glassmorphism design** throughout
- **Sticky sidebars** on desktop
- **Page transitions** between routes
- **Responsive** mobile-first design

## 🌐 Static Deployment (Render, Netlify, Vercel Static)

1. **Build the static site**:
   ```bash
   npm run build
   ```
   ✓ Creates `./out` folder with all static HTML/CSS/JS

2. **Deploy `./out` folder**:
   - **Render**: Static Site → Root: `./out`
   - **Netlify**: Drag `./out` folder
   - **Vercel**: Static export (no serverless functions)

3. **Custom Domain** (optional):
   - Render: Settings → Custom Domains
   - Point DNS `A` record to Render IP

## 📱 Live Preview

View the static demo: `npm run build && npx serve out`

## 🛠 Tech Stack

- **Next.js 14** App Router + Static Export
- **Tailwind CSS** + Custom CSS vars
- **Framer Motion** animations
- **TypeScript**
- **Lucide React** icons
- **Responsive** + Dark mode ready

## Adding Your Content

1. Replace `public/images/*` with your venue photos (1200px+ recommended)
2. Update `constants/halls.ts` with real venue data
3. Customize colors in `globals.css` (`--aura-amber`, etc.)

**Ready for production deployment!** 🚀
