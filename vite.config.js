import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH / SITE_URL let the same code run at a domain root (Netlify) or in a
// sub-folder such as https://fmukole.github.io/rainbowai-website/ (GitHub Pages).
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  define: { 'process.env.SITE_URL': JSON.stringify(process.env.SITE_URL || '') },
  plugins: [react()],
  server: { port: 4340 },
  preview: { port: 4340 },
  ssgOptions: { script: 'async', formatting: 'minify', dirStyle: 'nested' },
})
