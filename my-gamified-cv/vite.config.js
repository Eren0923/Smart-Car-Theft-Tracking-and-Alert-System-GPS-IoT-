import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: './', // Essential for GitHub Pages relative paths
  plugins: [react()],
})
