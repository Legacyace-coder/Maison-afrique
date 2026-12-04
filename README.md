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

## Cinematic sequences (Seedance → FFmpeg → WebP)

1. Generate a clip in Seedance and save it locally (e.g. `living-room.mp4`).
2. Extract optimised WebP frames (requires FFmpeg on your PATH):

   ```bash
   node scripts/extract-frames.mjs living-room.mp4 living-room --fps 24 --width 1920 --quality 80 --title "The Living Room"
   ```

   Frames are written to `public/sequences/living-room/` and registered in `public/sequences/index.json`.
3. The site loads that index at runtime and adds a pinned, scroll-scrubbed canvas section after the hero for each sequence. With no sequences present the page is unchanged. Reduced-motion users see the first frame only.

Tip: 3–5 second clips at 24 fps keep each sequence to a few MB.

## Roadmap

- Produce the Seedance clips
- Bedrooms, upper floor and terrace
