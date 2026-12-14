import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useReducedMotionPref } from './media.js'

// One Lenis instance for the whole page, shared through this module.
let lenis = null

// Height of the compact sticky nav plus a little breathing room.
export const NAV_OFFSET = 84

export function getLenis() {
  return lenis
}

// Starts Lenis (smooth wheel scrolling) unless the visitor prefers reduced motion.
export function useSmoothScroll() {
  const reduced = useReducedMotionPref()
  useEffect(() => {
    if (reduced) return
    lenis = new Lenis({ autoRaf: true, lerp: 0.12 })
    return () => {
      lenis.destroy()
      lenis = null
    }
  }, [reduced])
}

// After a page swap the document height changes; Lenis must re-measure before
// a jump, or it clamps the target to the old page's height.
function measure() {
  lenis?.resize()
}

export function scrollToY(y, { immediate = false } = {}) {
  measure()
  if (lenis) lenis.scrollTo(y, { immediate, force: true })
  else window.scrollTo({ top: y, behavior: 'auto' })
}

// Scrolls to a section (offset for the sticky nav) and moves keyboard focus there,
// so the next Tab press continues from the section the visitor jumped to.
export function scrollToSection(id, { immediate = false, focus = true } = {}) {
  const el = document.getElementById(id)
  if (!el) return false
  measure()
  if (lenis) {
    // Lenis reads the same offset from scroll-padding-top in styles.css.
    lenis.scrollTo(el, { immediate, force: true })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
    window.scrollTo({ top, behavior: 'auto' })
  }
  if (focus) el.focus({ preventScroll: true })
  return true
}

// Jump to a section right after a page renders (first load, or coming from a project page).
// Content above it can still change height for a moment: web fonts arrive, the GitHub list
// swaps its placeholders for real cards. A ResizeObserver keeps the section in place while
// that settles, and lets go as soon as the visitor scrolls or presses a key.
export function scrollToSectionSettled(id) {
  if (!scrollToSection(id, { immediate: true })) return
  const userEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown']
  const ro = new ResizeObserver(() => scrollToSection(id, { immediate: true, focus: false }))
  const stop = () => {
    ro.disconnect()
    clearTimeout(timer)
    userEvents.forEach((ev) => window.removeEventListener(ev, stop))
  }
  userEvents.forEach((ev) => window.addEventListener(ev, stop, { passive: true }))
  ro.observe(document.body)
  const timer = setTimeout(stop, 2500)
}

export function lockScroll(locked) {
  if (lenis) locked ? lenis.stop() : lenis.start()
  document.documentElement.classList.toggle('scroll-locked', locked)
}
