# Jay Bhadra Photography — Portfolio Website

A responsive, bilingual (Marathi default + English) React + TypeScript + Vite portfolio website for **Jay Bhadra Photography**, owned by **Anurag Jadhav**, with prominent top-level branding for **Gadekar Market Complex – Digital Kranti** (`https://gadekarmarketcomplex.app/`).

## Features
- **Prominent GMC Promotional Bar**: Always visible at the very top of the page above navigation with direct CTA to `https://gadekarmarketcomplex.app/`.
- **Bilingual Support (मराठी | English)**: Instant switching saved in `localStorage` with `Noto Sans Devanagari`.
- **Cinematic Dark Theme**: `#111111` deep black, `#1D1D1D` charcoal, `#D4AF67` muted gold, `#FFFFFF` white, `#E8E8E8` light grey.
- **Complete Service Categories (A–K)**: Easily editable in `src/data/services.ts` (including toggleable `enabled` flag for optional categories like Online & Digital Services).
- **Filterable Portfolio Gallery & Lightbox**: 14 categories with masonry-style responsive grid, lazy loading, and keyboard-friendly lightbox navigation (`src/data/portfolio.ts`).
- **Video Showreel**: Dedicated "Our Cinematic World" modal preview section.
- **Packages & Why Choose Us**: Editable inclusions and direct WhatsApp enquiry buttons (`src/data/packages.ts`).
- **WhatsApp-Only Enquiries**: Pre-filled WhatsApp message generator opening `https://wa.me/919226857190` — zero email forms or email links.
- **Floating Action Buttons**: WhatsApp, Call Now (`tel:+919226857190`), and Back to Top.

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploy to Netlify
1. Push this folder to GitHub.
2. In Netlify, click **Add new site → Import an existing project**.
3. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. `netlify.toml` is already included for SPA routing.

## Customizing Content
- **Portfolio Photos & Videos**: Edit `src/data/portfolio.ts` to replace sample URLs with actual studio work.
- **Services**: Edit `src/data/services.ts` to enable/disable or modify any service item.
- **Packages**: Edit `src/data/packages.ts` to adjust package names, inclusions, and optional pricing.
- **Instagram / Location**: Update constants in `src/data/config.ts` when provided by the studio owner.

---
Designed & Developed by **Gadekar Market Complex – Digital Kranti** (https://gadekarmarketcomplex.app/)
