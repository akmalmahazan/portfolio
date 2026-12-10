import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Used only at build time (scripts/prerender.mjs): renders the home page to HTML,
// so the first screen shows before the JavaScript has downloaded and run.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
