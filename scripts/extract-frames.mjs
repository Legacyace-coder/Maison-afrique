#!/usr/bin/env node
// Usage: npm run sequence:video -- <video> <name> [--fps 24] [--width 1920] [--quality 80] [--format jpeg|webp] [--title "Title"]
// Extracts a scroll-ready sequence with FFmpeg and registers it in public/sequences/index.json.
import { spawnSync } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'

const args = process.argv.slice(2)
const [video, name] = args
const opt = (flag, fallback) => {
  const index = args.indexOf(flag)
  return index < 0 ? fallback : args[index + 1]
}

if (!video || !name || name.startsWith('--') || !/^[a-z0-9-]+$/.test(name)) {
  console.error('Usage: npm run sequence:video -- <video> <name> [--fps 24] [--width 1920] [--quality 80] [--format jpeg|webp] [--title "Title"]')
  process.exit(1)
}

const input = resolve(video)
const fps = Number(opt('--fps', 24))
const width = Number(opt('--width', 1600))
const quality = Number(opt('--quality', 80))
const format = opt('--format', 'webp')
const title = opt('--title', name.replaceAll('-', ' '))

if (!existsSync(input)) throw new Error(`Video not found: ${input}`)
if (!Number.isFinite(fps) || fps < 1 || fps > 30) throw new Error('--fps must be between 1 and 30')
if (!Number.isInteger(width) || width < 640 || width > 1920 || width % 2) throw new Error('--width must be an even number between 640 and 1920')
if (!Number.isInteger(quality) || quality < 40 || quality > 95) throw new Error('--quality must be between 40 and 95')
if (!['jpeg', 'webp'].includes(format)) throw new Error('--format must be jpeg or webp')

const root = join(process.cwd(), 'public', 'sequences')
const output = join(root, name)
const extension = format === 'jpeg' ? 'jpg' : 'webp'
mkdirSync(root, { recursive: true })
rmSync(output, { recursive: true, force: true })
mkdirSync(output, { recursive: true })

const encoder = format === 'jpeg'
  ? ['-c:v', 'mjpeg', '-q:v', String(Math.max(2, Math.round(31 - quality * 0.29)))]
  : ['-c:v', 'libwebp', '-quality', String(quality), '-compression_level', '6']

const result = spawnSync('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-i', input,
  '-vf', `fps=${fps},scale='min(${width},iw)':-2:flags=lanczos`,
  ...encoder,
  join(output, `frame-%04d.${extension}`),
], { stdio: 'inherit' })

if (result.error) throw result.error
if (result.status !== 0) {
  console.error('FFmpeg failed. Install FFmpeg and ensure it is available on PATH.')
  process.exit(result.status ?? 1)
}

const pattern = new RegExp(`^frame-\\d{4}\\.${extension}$`)
const frames = readdirSync(output).filter((file) => pattern.test(file)).length
if (frames === 0) throw new Error('No frames were extracted.')

const indexPath = join(root, 'index.json')
const index = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, 'utf8')) : { sequences: [] }
index.sequences = index.sequences.filter((sequence) => sequence.id !== name)
index.sequences.push({
  id: name,
  title,
  frames,
  path: `/sequences/${name}/`,
  pattern: `frame-{n}.${extension}`,
  digits: 4,
})
writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\\n')
console.log(`Extracted ${frames} ${format.toUpperCase()} frames to ${output}`)
