import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Allow external connections
    port: 5173,
    allowedHosts: [
      'localhost',
      '.ngrok-free.app', // Allow all ngrok free subdomains
      '.ngrok.io', // Allow all ngrok.io subdomains
      '.ngrok.app', // Allow all ngrok.app subdomains
    ]
  },
  preview: {
    host: true,
    port: 4173,
    allowedHosts: [
      'localhost',
      '.ngrok-free.app',
      '.ngrok.io',
      '.ngrok.app',
    ]
  }
})
