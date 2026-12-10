import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { person } from '../data.js'
import { linkHandler } from '../lib/router.js'
import { useHydrated, useMediaQuery } from '../lib/media.js'
import { lockScroll } from '../lib/scroll.js'
import { EASE_OUT } from './Reveal.jsx'
import { Songs } from './Songs.jsx'

const SECTIONS = ['work', 'stack', 'credentials', 'github', 'contact']

// ─── Hooks used by the nav ───────────────────────────────────

// True once the page has scrolled a little: the nav then compacts.
function useScrolled(threshold = 24) {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => {
    const next = v > threshold
    setScrolled((prev) => (prev === next ? prev : next))
  })
  useEffect(() => setScrolled(window.scrollY > threshold), [threshold])
  return scrolled
}

// Which section is crossing the middle band of the screen right now.
function useActiveSection(enabled) {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!enabled) return
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const onTop = () => window.scrollY < 200 && setActive('')
    window.addEventListener('scroll', onTop, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onTop)
    }
  }, [enabled])
  return enabled ? active : ''
}

// ─── Small pieces ────────────────────────────────────────────

// "Text roll": on hover the label slides up and a copy rolls in from below.
// The copy is aria-hidden so screen readers read the label once.
function Roll({ children }) {
  return (
    <span className="roll">
      <span className="roll-a">{children}</span>
      <span className="roll-b" aria-hidden="true">
        {children}
      </span>
    </span>
  )
}

// Opens the PDF in a new tab. With no resume set in data.js, it's plain text instead of a dead link.
function ResumeLink({ className = 'nav-link', onNavigate }) {
  if (!person.resume) return <span className={`${className} is-muted`}>Resume (soon)</span>
  return (
    <a className={className} href={person.resume} target="_blank" rel="noopener" data-cursor="open" onClick={onNavigate}>
      <Roll>Resume</Roll>
    </a>
  )
}

// ─── Mobile menu sheet (below 860px) ─────────────────────────

function MobileMenu({ current }) {
  const hydrated = useHydrated() // the sheet is portalled into <body>, which only exists in the browser
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const sheetRef = useRef(null)
  const wide = useMediaQuery('(min-width: 860px)')

  function close({ returnFocus = false } = {}) {
    setOpen(false)
    if (returnFocus) btnRef.current?.focus()
  }

  // If the window grows past the breakpoint, the sheet closes itself.
  useEffect(() => {
    if (wide) setOpen(false)
  }, [wide])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    sheetRef.current?.querySelector('a, button')?.focus()

    // Escape closes; Tab cycles between the Menu button and the sheet's links.
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close({ returnFocus: true })
      }
      if (e.key !== 'Tab') return
      const focusables = [btnRef.current, ...sheetRef.current.querySelectorAll('a[href], button')]
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [open])

  // Unlock scrolling before the jump: the effect cleanup that unlocks runs too late,
  // after navigate() has already tried to scroll the locked page.
  const go = (hash) =>
    linkHandler(hash, () => {
      lockScroll(false)
      close()
    })

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className="menu-trigger"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      {/* Rendered into <body> through a portal: the nav bar uses a transform, and a
          transformed parent would trap position: fixed children inside it. */}
      {hydrated && createPortal(
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="sheet-scrim"
              onClick={() => close()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.2 }}
            />
            <motion.div
              id="mobile-menu"
              ref={sheetRef}
              className="sheet"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              data-lenis-prevent
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              <ul className="sheet-links">
                <li>
                  <a href="#work" aria-current={current === 'work' ? 'true' : undefined} onClick={go('#work')}>
                    Work
                  </a>
                </li>
                <li>
                  <a href="#stack" aria-current={current === 'stack' ? 'true' : undefined} onClick={go('#stack')}>
                    Tech stack
                  </a>
                </li>
                <li>
                  <a href="#credentials" aria-current={current === 'credentials' ? 'true' : undefined} onClick={go('#credentials')}>
                    Credentials
                  </a>
                </li>
                <li>
                  <a href="#github" aria-current={current === 'github' ? 'true' : undefined} onClick={go('#github')}>
                    On GitHub
                  </a>
                </li>
                <li>
                  <ResumeLink className="sheet-resume" onNavigate={() => close()} />
                </li>
              </ul>
              <a className="btn btn-primary sheet-contact" href="#contact" onClick={go('#contact')}>
                <span className="btn-label">Contact me</span>
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </>
  )
}

// ─── The nav bar ─────────────────────────────────────────────

export function Nav({ onHome }) {
  const scrolled = useScrolled()
  const section = useActiveSection(onHome)
  const current = onHome ? section : 'work'

  return (
    <header className={`nav ${scrolled ? 'is-compact' : ''}`}>
      <div className="nav-bg" aria-hidden="true" />
      <nav className="nav-inner" aria-label="Main">
        <a className="nav-brand" href="#top" onClick={linkHandler('#top')}>
          {person.name}
        </a>

        <ul className="nav-links">
          <li>
            <a
              className={`nav-link ${current === 'work' ? 'is-active' : ''}`}
              href="#work"
              aria-current={current === 'work' ? 'true' : undefined}
              onClick={linkHandler('#work')}
            >
              <Roll>Work</Roll>
            </a>
          </li>
          <li>
            <a
              className={`nav-link ${current === 'credentials' ? 'is-active' : ''}`}
              href="#credentials"
              aria-current={current === 'credentials' ? 'true' : undefined}
              onClick={linkHandler('#credentials')}
            >
              <Roll>Credentials</Roll>
            </a>
          </li>
          <li>
            <ResumeLink />
          </li>
          <li>
            <a className="btn btn-primary btn-small" href="#contact" onClick={linkHandler('#contact')}>
              <span className="btn-label">Contact me</span>
            </a>
          </li>
        </ul>

        <Songs />

        <div className="nav-mobile">
          <MobileMenu current={current} />
        </div>
      </nav>
    </header>
  )
}
