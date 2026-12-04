# Maison Afrique

An immersive ultra-luxury real-estate experience: a scroll-driven 3D walkthrough of a residence, from exterior arrival through the entrance, living room, dining room and kitchen.

## Stack

Vanilla TypeScript, Vite, Three.js, GSAP + ScrollTrigger, Tailwind CSS 4, Lucide. Hosted on Vercel.

## Scripts

```bash
npm install
npm run dev      # local development
npm run build    # type-check and production build into dist/
npm run preview  # serve the production build
```

## Structure

- `src/main.ts` – page markup, procedural Three.js scene, scroll-driven camera timeline, room captions
- `src/style.css` – styling
- `vercel.json` – Vercel build settings

## Roadmap

- Cinematic sequences produced with Seedance, extracted with FFmpeg and delivered as optimised WebP frames
- Bedrooms, upper floor and terrace
- Code-splitting to reduce the initial bundle
