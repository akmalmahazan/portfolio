import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The React plugin lets Vite understand JSX and gives fast refresh while you edit.
export default defineConfig({
  plugins: [react()],
  build: {
    // Keep fonts as real files: the CSP (font-src 'self' in vercel.json) blocks data: fonts.
    assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
  },
})
