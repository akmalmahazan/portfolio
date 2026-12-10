import { useSyncExternalStore } from 'react'

// useMediaQuery: returns true/false for a CSS media query and re-renders when it changes.
// useSyncExternalStore is React's way to subscribe to something outside React (here, the browser).
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

// useHydrated: false while the page is pre-built and during hydration, true in the browser after.
// Use it to hold back anything that needs document (portals) so the pre-built HTML matches.
const noop = () => () => {}
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false)
}

export const FINE_POINTER = '(hover: hover) and (pointer: fine)'
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

export function useReducedMotionPref() {
  return useMediaQuery(REDUCED_MOTION)
}

// Fancy effects (magnetic buttons, tilt, custom cursor, reading lamp) only run
// for a real mouse AND when the visitor has not asked for reduced motion.
export function useFancyPointer() {
  const fine = useMediaQuery(FINE_POINTER)
  const reduced = useMediaQuery(REDUCED_MOTION)
  return fine && !reduced
}

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
