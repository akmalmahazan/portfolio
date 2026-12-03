import { motion, useSpring } from 'motion/react'
import { clamp, useFancyPointer } from '../lib/media.js'

const SPRING = { stiffness: 260, damping: 18, mass: 0.5 }

// A button or link that is pulled a little toward the cursor on a spring.
// The label moves a bit further than the button, which gives it depth.
// Only active for a real mouse with motion allowed; otherwise it's a normal button.
export function Magnetic({ as = 'a', className = '', children, ...rest }) {
  const fancy = useFancyPointer()
  const x = useSpring(0, SPRING)
  const y = useSpring(0, SPRING)
  const lx = useSpring(0, SPRING)
  const ly = useSpring(0, SPRING)

  function onPointerMove(e) {
    if (!fancy || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    // Measure from the button's resting centre (subtract the current pull).
    const dx = e.clientX - (r.left + r.width / 2 - x.get())
    const dy = e.clientY - (r.top + r.height / 2 - y.get())
    x.set(clamp(dx * 0.3, -14, 14))
    y.set(clamp(dy * 0.3, -10, 10))
    lx.set(clamp(dx * 0.12, -6, 6))
    ly.set(clamp(dy * 0.12, -4, 4))
  }
  function reset() {
    x.set(0)
    y.set(0)
    lx.set(0)
    ly.set(0)
  }

  const Comp = as === 'button' ? motion.button : motion.a
  return (
    <Comp
      className={`btn ${className}`}
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.12 }}
      {...rest}
    >
      <motion.span className="btn-label" style={{ x: lx, y: ly }}>
        {children}
      </motion.span>
    </Comp>
  )
}
