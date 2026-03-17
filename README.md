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
│   │   └── [id]/page.tsx     # Hall detail with bento gallery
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
    └── images/               # Place your images here:
        ├── marriage.png
        ├── birthday.png
        └── party.png
```

## 🖼️ Adding Your Images

Replace the placeholder images in `public/images/` with your actual high-quality images:
- `marriage.png` — Used in Hero background + 2 hall cards
- `birthday.png` — Used in 2 hall cards  
- `party.png` — Used in 2 hall cards + CTA section background

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `aura-black` | `#080808` | Page background |
| `aura-charcoal` | `#111114` | Footer |
| `aura-card` | `#1c1c22` | Cards |
| `aura-amber` | `#e8a04a` | Primary accent |
| `aura-gold` | `#f5c842` | CTA gradient |
| `aura-rose` | `#e85a7a` | Secondary accent |
| `aura-cream` | `#f5ede0` | Body text |
| `aura-muted` | `#8888a0` | Muted text |

## ✨ Features

- **Parallax Hero** with Framer Motion `useScroll` + `useTransform`
- **Staggered letter animation** on hero heading
- **Glassmorphism cards** with frosted-blur footers
- **Entry-on-scroll animations** for feature blocks
- **Sticky sidebar filters** with live AnimatePresence grid reflow
- **Bento grid gallery** on hall detail pages
- **Sticky booking sidebar** with quick enquiry form
- **Split-screen contact** with floating labels + custom map
- **Page transitions** with fade + Y-axis shift
- **Scroll-aware Navbar** (transparent → deep charcoal glass)
- **Infinite city marquee** scroll

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** with custom design tokens
- **Framer Motion** v11
- **Lucide React** icons
- **TypeScript**
- **Google Fonts**: Cormorant Garamond + DM Sans + DM Mono
