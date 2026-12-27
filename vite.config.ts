import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' keeps every asset path relative, so the build works on GitHub Pages
// (user.github.io/repo/) and on any static host without changes.
export default defineConfig({
  base: './',
  plugins: [react()],
  // No data: URIs, so the Content-Security-Policy in public/_headers can stay strict.
  build: { assetsInlineLimit: 0 },
})
