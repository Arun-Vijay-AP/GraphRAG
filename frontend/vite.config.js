import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/upload_pdf': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
      '/api/generate_graph': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
      '/api/chat': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
      '/api/health': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
})
