import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  server: {
    port: 3000,
    host: '0.0.0.0',
    // Agent Portal API calls go to /api/v1 on this server and are forwarded to the
    // backend, so local development needs no CORS setup. Set API_PROXY_TARGET if
    // the backend isn't on http://localhost:3000 (start the backend first; Vite then
    // moves this site to the next free port).
    proxy: {
      '/api': {
        target: process.env.API_PROXY_TARGET || 'http://localhost:3000',
        changeOrigin: true
      }
    }
  },

  preview: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: ['pitchlinkapp.net']
    // OR: allowedHosts: 'all'
  },

  build: {
    rollupOptions: {
      input: {
        main: '/index.html',
        privacy: '/privacy-policy.html',
        privacyHost: '/privacy-policy-host.html'
      }
    }
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.')
    }
  }
})