import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

const CLICKABLE = 'a[href], button:not(:disabled), [data-cursor]'

// Custom cursor: a dot that follows the mouse 1:1, and a ring that trails on a spring.
// The ring grows over clickable things and shows a short verb from data-cursor="...".
// App only renders this for a real mouse with motion allowed.
export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 420, damping: 34, mass: 0.6 })

  const [visible, setVisible] = useState(false)
  const [target, setTarget] = useState({ active: false, label: '' })
  const visibleRef = useRef(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visibleRef.current) {
        // Jump the ring straight to the pointer on first appearance.
        rx.jump(e.clientX)
        ry.jump(e.clientY)
        visibleRef.current = true
        setVisible(true)
      }
    }
    const onOver = (e) => {
      // An embedded page (the song player) shows its own cursor and hides the mouse from us.
      if (e.target.tagName === 'IFRAME') return onLeave()
      const el = e.target.closest?.(CLICKABLE)
      const next = { active: Boolean(el), label: el?.dataset.cursor || '' }
      setTarget((prev) => (prev.active === next.active && prev.label === next.label ? prev : next))
    }
    const onLeave = () => {
      visibleRef.current = false
      setVisible(false)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    root.addEventListener('mouseleave', onLeave)
    return () => {
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      root.removeEventListener('mouseleave', onLeave)
    }
  }, [x, y, rx, ry])

  return (
    <div className={`cursor ${visible ? 'is-visible' : ''}`} aria-hidden="true">
      <motion.div className="cursor-ring" style={{ x: rx, y: ry }}>
        <div className={`cursor-ring-inner ${target.active ? 'is-active' : ''}`}>
          <span className={`cursor-label ${target.label ? 'has-label' : ''}`}>{target.label}</span>
        </div>
      </motion.div>
      <motion.div className="cursor-dot" style={{ x, y }} />
    </div>
  )
}
