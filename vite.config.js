import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const page = (file) => fileURLToPath(new URL(file, import.meta.url))

// Sitio de varias páginas: cada HTML de la raíz es una. `base: './'` permite publicarlo en cualquier hosting estático
// (Vercel, Netlify o GitHub Pages en una subcarpeta) sin configurar rutas.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: page('./index.html'),
        mediaKit: page('./media-kit.html'),
        speaker: page('./speaker.html'),
        taller: page('./taller.html'),
      },
    },
  },
})
