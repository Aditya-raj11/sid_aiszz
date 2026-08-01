import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs/promises'
import path from 'node:path'

const mediaExtensions = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.gif',
  '.mp3',
  '.mp4',
  '.webm',
  '.m4a',
  '.ogg',
  '.wav',
  '.mov',
])

async function copyDirectory(sourceDir, destinationDir) {
  await fs.mkdir(destinationDir, { recursive: true })

  const entries = await fs.readdir(sourceDir, { withFileTypes: true })

  await Promise.all(entries.map(async (entry) => {
    const sourcePath = path.join(sourceDir, entry.name)
    const destinationPath = path.join(destinationDir, entry.name)

    if (entry.isDirectory()) {
      await copyDirectory(sourcePath, destinationPath)
      return
    }

    await fs.copyFile(sourcePath, destinationPath)
  }))
}

function copyMediaAssets() {
  return {
    name: 'copy-media-assets',
    async closeBundle() {
      const rootDir = process.cwd()
      const distDir = path.resolve(rootDir, 'dist')

      await fs.mkdir(distDir, { recursive: true })

      const rootEntries = await fs.readdir(rootDir, { withFileTypes: true })
      await Promise.all(rootEntries.map(async (entry) => {
        if (!entry.isFile()) {
          return
        }

        if (!mediaExtensions.has(path.extname(entry.name).toLowerCase())) {
          return
        }

        await fs.copyFile(
          path.join(rootDir, entry.name),
          path.join(distDir, entry.name)
        )
      }))

      const webAssetsDir = path.join(rootDir, 'web_assets')
      try {
        const stats = await fs.stat(webAssetsDir)
        if (stats.isDirectory()) {
          await copyDirectory(webAssetsDir, path.join(distDir, 'web_assets'))
        }
      } catch {
        // No web_assets folder in this workspace.
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), copyMediaAssets()],
})
