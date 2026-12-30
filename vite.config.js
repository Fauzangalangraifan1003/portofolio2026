import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.dirname(fileURLToPath(import.meta.url))
const CV_ROUTE = '/CVFauzanGalangRaifan2026.pdf'
const CV_PATTERN = /^cv.*\.pdf$/i

// Always pick the most recently modified CV*.pdf in the project root.
function findLatestCv() {
  const candidates = fs
    .readdirSync(rootDir)
    .filter((file) => CV_PATTERN.test(file))
    .map((file) => {
      const fullPath = path.join(rootDir, file)
      return { fullPath, mtimeMs: fs.statSync(fullPath).mtimeMs }
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs)

  return candidates[0]?.fullPath ?? null
}

function latestCvPlugin() {
  return {
    name: 'latest-cv',
    configureServer(server) {
      const onCvFileEvent = (file) => {
        if (path.dirname(path.resolve(file)) === rootDir && CV_PATTERN.test(path.basename(file))) {
          server.ws.send({ type: 'full-reload' })
        }
      }

      server.watcher.on('change', onCvFileEvent)
      server.watcher.on('add', onCvFileEvent)
      server.watcher.on('unlink', onCvFileEvent)

      // Serve the latest root CV directly so replacing it updates the site without copying.
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] !== CV_ROUTE) return next()

        const cvPath = findLatestCv()
        if (!cvPath) return next()

        res.setHeader('Content-Type', 'application/pdf')
        res.setHeader('Content-Disposition', 'inline; filename="CVFauzanGalangRaifan2026.pdf"')
        res.setHeader('Cache-Control', 'no-store')
        fs.createReadStream(cvPath).pipe(res)
      })
    },
    closeBundle() {
      const cvPath = findLatestCv()
      if (!cvPath) return

      const outDir = path.resolve(rootDir, 'dist')
      fs.mkdirSync(outDir, { recursive: true })
      const target = path.join(outDir, path.basename(CV_ROUTE))
      fs.copyFileSync(cvPath, target)
      console.log(`[latest-cv] ${path.basename(cvPath)} -> ${path.relative(rootDir, target)}`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    latestCvPlugin(),
  ],
})
