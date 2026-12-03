import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The React plugin lets Vite understand JSX and gives fast refresh while you edit.
export default defineConfig({
  plugins: [react()],
})
