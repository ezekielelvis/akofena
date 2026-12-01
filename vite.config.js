import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Set VITE_BASE=/akofena/ for GitHub Pages (npm run build:pages) (the site then lives under that path). Locally it is served from /.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [tailwindcss()],
})
