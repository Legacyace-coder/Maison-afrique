# Photorealistic image-sequence workflow

Maison Afrique can use scroll-scrubbed still-image sequences without a paid video service.

## Build a sequence from one generated still

1. Save a generated architectural image locally.
2. Install FFmpeg and make sure `ffmpeg` is available on PATH.
3. Run:

```bash
npm run sequence:still -- ./path/to/mansion-exterior.png homepage-exterior --title "The arrival" --frames 72 --seconds 6 --width 1600 --quality 78 --format webp
```

Use `--format jpeg` if a JPEG sequence is specifically required. WebP is the recommended website format because it is generally much smaller at comparable visual quality.

The script creates numbered frames under `public/sequences/<name>/` and registers the sequence in `public/sequences/index.json`. The existing sequence renderer reads that manifest and progressively loads frames for scroll playback.

## Camera direction

- `--direction center`: push in towards the centre
- `--direction left`: bias the camera towards the left side
- `--direction right`: bias the camera towards the right side

This single-image workflow creates a controlled cinematic push-in / pan. It does not invent new architectural space. For an actual exterior-to-interior walkthrough, create separate consistent keyframes for the approach, entrance, living room and subsequent spaces, then use a generated video or a designed transition between those scenes.

## Suggested production order

1. Exterior establishing view
2. Entrance approach
3. Entrance threshold / doors
4. Double-height living room
5. Dining and kitchen
6. Private wing and master suite
7. Terrace, pool and garden

Keep each page's sequence independent and keep individual frame sets optimized. Do not commit source video masters to the public asset directory.
