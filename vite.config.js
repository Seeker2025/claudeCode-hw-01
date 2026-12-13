import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site at https://<user>.github.io/claudeCode-hw-01/
  base: '/claudeCode-hw-01/',
  plugins: [react()],
})
