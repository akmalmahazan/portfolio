import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import App from './App.jsx'
// Fonts are bundled with the site (no Google Fonts request blocking the first paint).
// Fraunces (headings) uses the opsz axis; Instrument Sans (body); JetBrains Mono (labels).
import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/instrument-sans'
import '@fontsource-variable/jetbrains-mono'
import './styles.css'

// We handle scroll position ourselves when moving between pages.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

const app = (
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>
)

// The home page arrives pre-built in index.html (scripts/prerender.mjs): React attaches to it
// (hydrates) instead of drawing it again. A project link (#case-…) or the dev server has
// nothing matching to attach to, so React draws from scratch there.
const root = document.getElementById('root')
if (root.hasChildNodes() && !location.hash.startsWith('#case-')) {
  hydrateRoot(root, app)
} else {
  root.textContent = ''
  document.documentElement.classList.remove('is-case') // see the script in index.html
  createRoot(root).render(app)
}
