import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      // One HTML file per route that needs its own link preview and search metadata.
      input: {
        home: path.resolve(__dirname, 'index.html'),
        productVelocity2026: path.resolve(__dirname, 'summits/product-velocity-2026/index.html'),
        partner: path.resolve(__dirname, 'partner/index.html'),
      },
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})