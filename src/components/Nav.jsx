import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { featuredProjects, person } from '../data.js'
import { linkHandler, projectHash } from '../lib/router.js'
import { FINE_POINTER, useMediaQuery } from '../lib/media.js'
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

// ─── Work dropdown ───────────────────────────────────────────

function WorkDropdown({ active }) {
  const [open, setOpen] = useState(false)
  const [instant, setInstant] = useState(false) // opened from the keyboard → no animation
  const openedBy = useRef(null) // 'hover' | 'click' | 'key'
  const timer = useRef(null)
  const focusOnOpen = useRef(null)
  const wrapRef = useRef(null)
  const btnRef = useRef(null)
  const itemRefs = useRef([])
  const hoverCapable = useMediaQuery(FINE_POINTER)

  const items = [
    ...featuredProjects.map((p) => ({ key: p.id, href: projectHash(p.id), label: p.label, title: p.title })),
    { key: 'all', href: '#work', label: 'Home page', title: 'All projects' },
  ]

  function show(by, { instant: noAnim = false } = {}) {
    openedBy.current = by
    setInstant(noAnim)
    setOpen(true)
  }
  function close({ returnFocus = false } = {}) {
    clearTimeout(timer.current)
    setOpen(false)
    if (returnFocus) btnRef.current?.focus()
  }

  // Close on a click/tap anywhere outside.
  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) close()
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  // After opening with the keyboard, move focus into the list.
  useEffect(() => {
    if (open && focusOnOpen.current !== null) {
      itemRefs.current.at(focusOnOpen.current)?.focus()
      focusOnOpen.current = null
    }
  }, [open])

  useEffect(() => () => clearTimeout(timer.current), [])

  function onButtonClick(e) {
    // If hover already opened it, a click "pins" it open instead of closing it.
    if (open && openedBy.current === 'hover') {
      openedBy.current = 'click'
      return
    }
    if (open) close()
    else show('click', { instant: e.detail === 0 }) // detail 0 = Enter/Space, not a mouse click
  }

  function onButtonKeyDown(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const index = e.key === 'ArrowDown' ? 0 : -1
      if (open) itemRefs.current.at(index)?.focus()
      else {
        focusOnOpen.current = index
        show('key', { instant: true })
      }
    } else if (e.key === 'Escape' && open) {
      e.preventDefault()
      close()
    }
  }

  function onListKeyDown(e) {
    const list = itemRefs.current.filter(Boolean)
    const i = list.indexOf(document.activeElement)
    let next = null
    if (e.key === 'ArrowDown') next = (i + 1) % list.length
    else if (e.key === 'ArrowUp') next = (i - 1 + list.length) % list.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = list.length - 1
    else if (e.key === 'Escape') {
      e.preventDefault()
      close({ returnFocus: true })
      return
    }
    if (next !== null) {
      e.preventDefault()
      list[next].focus()
    }
  }

  // Hover: open after a short pause (mouse only), close shortly after leaving if hover opened it.
  function onPointerEnter(e) {
    if (e.pointerType !== 'mouse' || !hoverCapable) return
    clearTimeout(timer.current)
    if (!open) timer.current = setTimeout(() => show('hover'), 120)
  }
  function onPointerLeave(e) {
    if (e.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    if (open && openedBy.current === 'hover') timer.current = setTimeout(() => close(), 160)
  }

  // Tabbing out of the menu closes it.
  function onBlur(e) {
    if (open && !wrapRef.current?.contains(e.relatedTarget)) close()
  }

  return (
    <div className="dropdown" ref={wrapRef} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onBlur={onBlur}>
      <button
        ref={btnRef}
        type="button"
        className={`nav-link dropdown-trigger ${active ? 'is-active' : ''}`}
        aria-expanded={open}
        aria-controls="work-menu"
        onClick={onButtonClick}
        onKeyDown={onButtonKeyDown}
      >
        <Roll>Work</Roll>
        <svg className="chevron" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="work-menu"
            className="dropdown-panel"
            onKeyDown={onListKeyDown}
            initial={instant ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={instant ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.97, transition: { duration: 0.12 } }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            style={{ transformOrigin: 'top left' }}
          >
            <ul>
              {items.map((it, i) => (
                <li key={it.key} className={it.key === 'all' ? 'dropdown-all' : ''}>
                  <a
                    ref={(el) => (itemRefs.current[i] = el)}
                    href={it.href}
                    className="dropdown-item"
                    data-cursor="open"
                    onClick={linkHandler(it.href, () => close())}
                  >
                    <span className="dropdown-label">{it.label}</span>
                    <span className="dropdown-title">{it.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Mobile menu sheet (below 860px) ─────────────────────────

function MobileMenu({ current }) {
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

  const go = (hash) => linkHandler(hash, () => close())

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
      {createPortal(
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
              <p className="sheet-heading">Projects</p>
              <ul className="sheet-projects">
                {featuredProjects.map((p) => (
                  <li key={p.id}>
                    <a href={projectHash(p.id)} onClick={go(projectHash(p.id))}>
                      <span className="dropdown-label">{p.label}</span>
                      <span className="dropdown-title">{p.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="sheet-links">
                <li>
                  <a href="#work" aria-current={current === 'work' ? 'true' : undefined} onClick={go('#work')}>
                    Selected work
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
            <WorkDropdown active={current === 'work'} />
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
