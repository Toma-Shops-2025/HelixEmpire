import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'

export default defineConfig({
  base: '/',
  plugins: [
    TanStackRouterVite(),
    react(),
    tailwindcss(),
    {
      name: 'legal-pages-and-spa-fallback',
      closeBundle() {
        const dist = path.resolve(__dirname, 'dist')
        const privacyHtml = path.join(dist, 'privacy.html')
        const privacyDir = path.join(dist, 'privacy')
        if (fs.existsSync(privacyHtml)) {
          fs.mkdirSync(privacyDir, { recursive: true })
          fs.copyFileSync(privacyHtml, path.join(privacyDir, 'index.html'))
        }
        const indexHtml = path.join(dist, 'index.html')
        if (fs.existsSync(indexHtml)) {
          fs.copyFileSync(indexHtml, path.join(dist, '404.html'))
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
