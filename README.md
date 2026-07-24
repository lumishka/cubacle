# Cubacle — Marketing Site

Production-quality Next.js 14 (App Router) landing page for Cubacle, an enterprise integration platform.

## Stack
- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- Framer Motion
- next/font (Instrument Serif, Inter, IBM Plex Mono)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

```
app/
  layout.tsx      Root layout, font loading, metadata
  page.tsx         Composes all sections
  globals.css      Design tokens, base styles, utilities
components/
  Nav.tsx          Floating pill navigation with scroll-aware hide/solid states
  Hero.tsx         Canvas particle network + mouse parallax + stat strip
  Problem.tsx      Editorial statement + fragmented systems chip list
  Platform.tsx     Animated SVG hub-and-spoke diagram
  Capabilities.tsx Expanding accordion of platform primitives
  Process.tsx      Sequential onboarding timeline with animated connector
  Deployment.tsx   Tabbed deployment environment comparison
  WhyCubacle.tsx   Before/after comparison table + compliance strip
  CTA.tsx          Closing statement + actions
  Footer.tsx       Sitemap + legal
```

## Notes
- Respects `prefers-reduced-motion` (canvas animation and CSS transitions).
- All interactive elements have visible focus states (`.focus-ring`).
- Fully responsive from 360px up; canvas network gracefully degrades particle count by viewport area.
