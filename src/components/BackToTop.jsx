import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { scrollToY } from '../lib/scroll.js'

// The round button, bottom right. It appears after the first screen, and its ring
// fills up as you get further down the page.
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > window.innerHeight * 0.9))

  function toTop() {
    scrollToY(0)
    // The button is about to disappear, so move keyboard focus to the top as well.
    const target = document.getElementById('page-title') ?? document.getElementById('main')
    target.focus({ preventScroll: true })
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
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg className="to-top-ring" viewBox="0 0 52 52" aria-hidden="true">
            <circle className="to-top-track" cx="26" cy="26" r="24" />
            <motion.circle cx="26" cy="26" r="24" style={{ pathLength: scrollYProgress }} />
          </svg>
          <svg className="to-top-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
