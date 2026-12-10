import { useSyncExternalStore } from 'react'
import { scrollToSection, scrollToY } from './scroll.js'

// A tiny hash router.
//   "#case-<id>"  → that project's page
//   anything else → the home page ("#work", "#credentials" etc. are sections on it)
// The hash never reaches the server, so this works on Vercel/Netlify with no config.

const listeners = new Set()
function subscribe(cb) {
  listeners.add(cb)
  window.addEventListener('popstate', cb) // back / forward buttons
  window.addEventListener('hashchange', cb) // someone edits the URL by hand
  return () => {
    listeners.delete(cb)
    window.removeEventListener('popstate', cb)
    window.removeEventListener('hashchange', cb)
  }
}

export function useHash() {
  return useSyncExternalStore(subscribe, () => window.location.hash, () => (typeof window === 'undefined' ? '' : window.location.hash))
}

export const projectHash = (id) => `#case-${id}`

// viaLink: true when the last route change came from a click on our own link
// (false means the back/forward buttons or a hand-typed URL did it).
export const memory = { viaLink: false }

export function navigate(hash) {
  const target = hash === '#top' ? '' : hash
  const current = window.location.hash
  const onHome = !current.startsWith('#case-')

  // Same place again (e.g. clicking "Credentials" twice): just scroll, no new history entry.
  if (target === current) {
    if (target === '') scrollToY(0)
    else scrollToSection(target.slice(1))
    return
  }
  // Save the home page's scroll position on its own history entry,
  // so the back button can put the visitor exactly where they were.
  if (onHome) history.replaceState({ y: window.scrollY }, '')
  memory.viaLink = true
  history.pushState(null, '', target || window.location.pathname + window.location.search)
  listeners.forEach((cb) => cb())
}

// onClick handler for <a href="#..."> links: keeps the real href (so middle-click,
// copy link and no-JS still work) but routes through navigate() for normal clicks.
export function linkHandler(hash, after) {
  return (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    after?.()
    navigate(hash)
  }
}
