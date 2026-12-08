# Photorealistic image-sequence workflow

Maison Afrique can use scroll-scrubbed image sequences without a paid video service.

## Preferred path: a real generated video

1. Generate consistent architectural keyframes and animate them with a free image-to-video service or an available local model.
2. Save the finished video locally.
3. Extract frames:

```bash
npm run sequence:video -- ./path/to/homepage-arrival.mp4 homepage-arrival --title "The arrival" --fps 24 --width 1600 --quality 80 --format jpeg
```

Use `--format webp` for smaller website assets. The command creates numbered frames under `public/sequences/<name>/` and registers the sequence in `public/sequences/index.json`. The existing browser renderer reads this manifest and draws frames to a canvas while scrolling.

## Still-image fallback

A single generated still can create a controlled push-in/pan when video generation is unavailable:

```bash
npm run sequence:still -- ./path/to/mansion-exterior.png homepage-exterior --title "The arrival" --frames 72 --seconds 6 --width 1600 --quality 78 --format webp
```

This is a camera crop, not a true walkthrough: it cannot reveal unseen rooms or invent new architecture. Use it for establishing shots and detail studies, not as a substitute for a continuous exterior-to-interior journey.

## Quality and asset rules

- Keep one consistent master-property design across homepage exterior, entrance and interior shots.
- Use multiple consistent keyframes or a generated video for room-to-room travel.
- Use a distinct visual treatment for Residences, Developments, About and Private Viewing.
- Prefer WebP for production delivery; JPEG is available for workflows that require JPEG frames.
- Keep source video masters outside the public asset directory.
- Check total sequence size before committing assets; avoid large, unoptimized frame sets.

## Suggested homepage production order

1. Exterior establishing view
2. Entrance approach
3. Entrance threshold / doors
4. Double-height living room
5. Dining and kitchen
6. Private wing and master suite
7. Terrace, pool and garden

The image-generation and video-generation stages remain separate from this repository pipeline. No generated architectural assets are included until they have been produced and reviewed.
