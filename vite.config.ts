import { resolve } from 'node:path'
import type { Connect } from 'vite'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Mirrors the rewrites in vercel.json for the dev and preview servers.
const routeRewrites: Connect.NextHandleFunction = (req, _res, next) => {
  const [path, query = ''] = (req.url ?? '').split('?')
  const suffix = query ? `?${query}` : ''
  if (/^\/residences\/[^/.]+\/?$/.test(path)) {
    req.url = `/residence.html${suffix}`
  } else if (/^\/(residences|developments|about|private-viewing)\/?$/.test(path)) {
    req.url = `${path.replace(/\/$/, '')}/index.html${suffix}`
  }
  next()
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: 'maison-route-rewrites',
      configureServer: (server) => { server.middlewares.use(routeRewrites) },
      configurePreviewServer: (server) => { server.middlewares.use(routeRewrites) },
    },
  ],
  build: {
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        residences: resolve(import.meta.dirname, 'residences/index.html'),
        residence: resolve(import.meta.dirname, 'residence.html'),
        developments: resolve(import.meta.dirname, 'developments/index.html'),
        about: resolve(import.meta.dirname, 'about/index.html'),
        viewing: resolve(import.meta.dirname, 'private-viewing/index.html'),
      },
      output: {
        codeSplitting: {
          groups: [
            { name: 'three', test: /node_modules[\\/]three/ },
            { name: 'gsap', test: /node_modules[\\/]gsap/ },
          ],
        },
      },
    },
  },
  devtools: {
    apply: 'serve',
  },
})
