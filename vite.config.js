import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,          // listen on all addresses
    strictPort: true,    // fail if port 5173 busy
    cors: true,          // enable CORS for all origins
    allowedHosts: ['.ngrok-free.app', 'localhost']  // allow all ngrok subdomains + localhost
  }
})