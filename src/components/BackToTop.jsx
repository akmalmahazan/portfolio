import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { scrollToY } from '../lib/scroll.js'
import { EASE_OUT } from './Reveal.jsx'

// Round button, bottom right. Appears after the first screen; the ring fills with scroll progress.
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll()
  const [show, setShow] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => {
    const next = v > window.innerHeight * 0.9
    setShow((prev) => (prev === next ? prev : next))
  })

  function toTop() {
    scrollToY(0)
    // Move keyboard focus back to the top of the page too.
    document.getElementById('page-title')?.focus({ preventScroll: true })
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          className="to-top"
          aria-label="Back to top"
          onClick={toTop}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          <svg viewBox="0 0 48 48" aria-hidden="true" className="to-top-ring">
            <circle cx="24" cy="24" r="22" className="to-top-track" />
            <motion.circle cx="24" cy="24" r="22" className="to-top-progress" style={{ pathLength: scrollYProgress }} />
          </svg>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="to-top-arrow">
            <path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
