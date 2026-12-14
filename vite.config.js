import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  build: { cssMinify: process.env.VERCEL ? "lightningcss" : false },
  plugins: [react()],
})
