#!/usr/bin/env node
// Usage: node scripts/extract-frames.mjs <video> <name> [--fps 24] [--width 1920] [--quality 80] [--title "Title"]
// Extracts WebP frames with FFmpeg into public/sequences/<name>/ and registers
// the sequence in public/sequences/index.json so the site picks it up.
import { spawnSync } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const args = process.argv.slice(2)
const [video, name] = args
const opt = (flag, fallback) => {
  const i = args.indexOf(flag)
  return i === -1 ? fallback : args[i + 1]
}

if (!video || !name || name.startsWith('--') || !/^[a-z0-9-]+$/.test(name)) {
  console.error('Usage: node scripts/extract-frames.mjs <video> <name> [--fps 24] [--width 1920] [--quality 80] [--title "Title"]')
  console.error('<name> must be lowercase letters, digits and hyphens.')
  process.exit(1)
}

const fps = Number(opt('--fps', 24))
const width = Number(opt('--width', 1920))
const quality = Number(opt('--quality', 80))
const title = opt('--title', name)

const root = join(process.cwd(), 'public', 'sequences')
const out = join(root, name)
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

const ffmpeg = spawnSync('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-i', video,
  '-vf', `fps=${fps},scale='min(${width},iw)':-2:flags=lanczos`,
  '-c:v', 'libwebp', '-quality', String(quality), '-compression_level', '6',
  join(out, 'frame-%04d.webp'),
], { stdio: 'inherit' })

if (ffmpeg.status !== 0) {
  console.error('FFmpeg failed. Is it installed and on your PATH?')
  process.exit(ffmpeg.status ?? 1)
}

const frames = readdirSync(out).filter((f) => /^frame-\d{4}\.webp$/.test(f)).length
if (frames === 0) {
  console.error('No frames were extracted.')
  process.exit(1)
}

const indexPath = join(root, 'index.json')
const index = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, 'utf8')) : { sequences: [] }
index.sequences = index.sequences.filter((s) => s.id !== name)
index.sequences.push({
  id: name,
  title,
  frames,
  path: `/sequences/${name}/`,
  pattern: 'frame-{n}.webp',
  digits: 4,
})
writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n')
console.log(`Extracted ${frames} frames to ${out}`)
