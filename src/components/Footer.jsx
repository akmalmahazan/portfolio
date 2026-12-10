import { useEffect, useState } from 'react'
import { footer, person } from '../data.js'
import { useHydrated } from '../lib/media.js'
import { linkHandler } from '../lib/router.js'
import { Logo } from './Logo.jsx'

// Live clock in Malaysia time, updated at the start of each minute.
// It starts empty and is filled in the browser: the pre-built HTML (scripts/prerender.mjs)
// would otherwise carry the build time and not match.
function Clock() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone: person.timeZone, hour: '2-digit', minute: '2-digit' }).format(new Date())
  const [time, setTime] = useState('--:--')
  useEffect(() => {
    let t
    const tick = () => {
      setTime(fmt())
      t = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
    }
    tick()
    return () => clearTimeout(t)
  }, [])
  return (
    <p className="clock">
      {footer.place}, <time>{time}</time> {person.timeZoneLabel}
    </p>
  )
}

function ResumeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 2.5h9l5 5v14H5zM9 12h6M9 16.5h6" />
    </svg>
  )
}

export function Footer() {
  const hydrated = useHydrated() // the year is filled in the browser, like the clock
  const elsewhere = [
    { name: 'GitHub', href: person.github, icon: <Logo name="GitHub" size={16} mono /> },
    { name: 'LinkedIn', href: person.linkedin, icon: <Logo name="LinkedIn" size={16} mono /> },
    { name: 'Resume', href: person.resume, icon: <ResumeIcon /> },
  ].filter((l) => l.href)

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="footer-name">{person.fullName}</p>
            <p className="footer-about">{footer.about}</p>
          </div>
          <nav aria-labelledby="footer-site">
            <p id="footer-site" className="footer-heading">
              Site
            </p>
            <ul>
              {footer.links.map(([label, hash]) => (
                <li key={hash}>
                  <a className="footer-link" href={hash} onClick={linkHandler(hash)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-elsewhere">
            <p id="footer-elsewhere" className="footer-heading">
              Elsewhere
            </p>
            <ul>
              {elsewhere.map((l) => (
                <li key={l.name}>
                  <a className="footer-link" href={l.href} target="_blank" rel="noopener noreferrer" data-cursor="visit">
                    {l.icon}
                    {l.name} ↗<span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>
            © {hydrated ? new Date().getFullYear() : null} {person.name}. {footer.builtWith}.
          </p>
          <Clock />
        </div>
      </div>
      {/* Penang at sunset. Decorative, so it's a CSS background. */}
      <div className="penang" />
    </footer>
  )
}
