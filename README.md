# Visora AI — Landing Page

Production-ready React landing page for Visora AI, an AI photo transformation product.

## Stack
- **React 18** (Create React App)
- **Tailwind CSS** (utility-first, tokens via tailwind.config.js)
- **Inter** font via Google Fonts
- **Vercel** deploy (zero config)

## Getting Started

```bash
npm install
npm start
# → http://localhost:3000
```

## Build & Deploy

```bash
npm run build        # outputs to /build
```

**Vercel:** Push to GitHub → Import at vercel.com/new → Deploy.  
`vercel.json` is included — Vercel auto-detects Create React App.

## Sections
1. **Navbar** — Sticky glass blur, Visora AI branding, primary CTA
2. **Hero** — Headline, subheadline, two CTAs, draggable before/after slider (auto-animates)
3. **Transformation Showcase** — 3 style cards + section CTA
4. **How It Works** — 3-step process + section CTA
5. **Social Proof** — Stats row + testimonials + section CTA
6. **Final CTA** — Conversion section with two buttons
7. **Footer** — Logo, links, copyright

## CTAs (all consistent — same style, radius, hover)
- Hero: `Start Creating` / `See Examples`
- Showcase: `Try Your First Transformation`
- How It Works: `Preview Your Transformation`
- Social Proof: `Try Your First AI Transformation`
- Final CTA: `Start Creating` / `See Example Results`
