import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Increase asset limit so video/image files are served as-is
  build: {
    assetsInlineLimit: 0,
  },
  server: {
    port: 5173,
  },
})
