import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { hero, person } from '../data.js'
import { FINE_POINTER, useHydrated, useMediaQuery, useReducedMotionPref } from '../lib/media.js'
import { linkHandler } from '../lib/router.js'
import { Magnetic } from './Magnetic.jsx'
import { Mark } from './Mark.jsx'
import { EASE_OUT, Reveal } from './Reveal.jsx'

const claims = hero.intro.filter((p) => typeof p === 'object' && p.claim)

// Shortest distance from a point to any of an element's line boxes
// (a claim can wrap onto two lines, so it can have several boxes).
function distanceTo(el, x, y) {
  let best = Infinity
  for (const r of el.getClientRects()) {
    const dx = Math.max(r.left - x, 0, x - r.right)
    const dy = Math.max(r.top - y, 0, y - r.bottom)
    best = Math.min(best, Math.hypot(dx, dy))
  }
  return best
}

export function Hero() {
  const hasMouse = useMediaQuery(FINE_POINTER)
  const reduced = useReducedMotionPref()
  const sectionRef = useRef(null)
  const lampRef = useRef(null)
  const claimRefs = useRef([])
  const activeRef = useRef(null)

  const [nearest, setNearest] = useState(null) // index of the claim nearest the mouse or finger
  const hydrated = useHydrated()
  // Touch screens start with the first note showing; the pre-built page shows none,
  // since it can't know yet whether there's a mouse.
  const active = nearest ?? (hydrated && !hasMouse ? 0 : null)
  const [photoClear, setPhotoClear] = useState(false)
  const [lampOn, setLampOn] = useState(false)
  const [showAll, setShowAll] = useState(false)

  // Runs when the mouse moves, and when a finger touches or drags.
  function onPoint(e) {
    if (reduced) return
    // Move the lamp without re-rendering React.
    const box = sectionRef.current.getBoundingClientRect()
    lampRef.current.style.setProperty('--lx', `${e.clientX - box.left}px`)
    lampRef.current.style.setProperty('--ly', `${e.clientY - box.top}px`)
    if (!lampOn) setLampOn(true)

    // Find the nearest claim; only update state when it changes.
    let closest = 0
    let nearestD = Infinity
    claimRefs.current.forEach((el, i) => {
      const d = distanceTo(el, e.clientX, e.clientY)
      if (d < nearestD) {
        nearestD = d
        closest = i
      }
    })
    if (activeRef.current !== closest) {
      activeRef.current = closest
      setNearest(closest)
    }
  }

  function onPointerLeave(e) {
    if (e.pointerType !== 'mouse') return // lifting a finger keeps the note open
    activeRef.current = null
    setNearest(null)
    setLampOn(false)
  }

  let claimIndex = 0
  const paragraph = hero.intro.map((part, i) => {
    if (typeof part === 'string') return part
    if (part.mark) return <Mark key={i}>{part.mark}</Mark>
    const n = claimIndex++
    return (
      <span key={i} ref={(el) => (claimRefs.current[n] = el)} className={`claim ${active === n ? 'is-active' : ''}`}>
        {part.claim}
        <sup>{n + 1}</sup>
      </span>
    )
  })

  return (
    <section
      id="top"
      ref={sectionRef}
      className="hero"
      aria-labelledby="page-title"
      onPointerDown={onPoint}
      onPointerMove={onPoint}
      onPointerLeave={onPointerLeave}
    >
      <div ref={lampRef} className={`lamp ${lampOn ? 'is-on' : ''}`} aria-hidden="true" />

      <div className="wrap hero-inner">
        <div className="hero-main">
          {/* initial={false}: the first screen shows at once instead of fading in,
              so the browser can paint it before the JavaScript finishes (faster LCP). */}
          <Reveal initial={false} as="p" className="status" i={0}>
            <span className="status-dot" aria-hidden="true" />
            {hero.status}
          </Reveal>

          <Reveal initial={false} as="h1" i={1} id="page-title" tabIndex={-1} className="hero-name">
            {person.heroName}
          </Reveal>

          <Reveal initial={false} i={2}>
            <p className="hero-intro">{paragraph}</p>
          </Reveal>

          <Reveal initial={false} i={3} className="hero-actions">
            <Magnetic href="#work" className="btn-primary" onClick={linkHandler('#work')}>
              {hero.primaryAction}
            </Magnetic>
            <button
              type="button"
              className="btn btn-ghost"
              aria-expanded={showAll}
              aria-controls="evidence-list"
              onClick={() => setShowAll((s) => !s)}
            >
              <span className="btn-label">{showAll ? hero.evidenceButtonOpen : hero.evidenceButton}</span>
            </button>
          </Reveal>

          <div id="evidence-list" className="evidence-wrap">
            <AnimatePresence initial={false}>
              {showAll && (
                <motion.ol
                  className="evidence"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                >
                  {claims.map((c, i) => (
                    <li key={c.claim}>
                      <span className="evidence-num" aria-hidden="true">
                        {i + 1}
                      </span>
                      <span>
                        <strong>{c.claim}</strong>
                        <span className="evidence-sep">: </span>
                        {c.note}
                      </span>
                    </li>
                  ))}
                </motion.ol>
              )}
            </AnimatePresence>
          </div>

          <Reveal initial={false} as="ul" i={4} className="hero-facts">
            {hero.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </Reveal>
        </div>

        <Reveal initial={false} i={2} className="hero-side">
          {person.photo && (
            // Blurred until hovered, tapped or pressed with the keyboard.
            <button
              type="button"
              className={`hero-photo ${photoClear ? 'is-clear' : ''}`}
              aria-pressed={photoClear}
              onClick={() => setPhotoClear((c) => !c)}
            >
              <img src={person.photo} srcSet={`${person.photoSmall} 480w, ${person.photo} 960w`} sizes="(min-width: 1000px) 378px, 146px" alt={`Portrait of ${person.fullName}`} width="960" height="1200" fetchPriority="high" />
              {/* A grey, blurred copy on top, which fades away (see .hero-photo-veil). */}
              <img className="hero-photo-veil" src={person.photo} srcSet={`${person.photoSmall} 480w, ${person.photo} 960w`} sizes="(min-width: 1000px) 378px, 146px" alt="" width="960" height="1200" />
              <span className="hero-photo-hint" aria-hidden="true">
                Tap to see
              </span>
            </button>
          )}
          {/* Margin notes. Keyboard and screen reader users get the evidence list. */}
          {!reduced && (
            <div className="margin" aria-hidden="true">
              <AnimatePresence initial={false}>
                {active !== null && (
                  <motion.p
                    key={active}
                    className="margin-note"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    <span className="margin-num">{active + 1}</span>
                    {claims[active].note}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
