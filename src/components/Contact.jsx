import { useEffect, useRef, useState } from 'react'
import { footer, person, sections } from '../data.js'
import { BridgeArt } from './BridgeArt.jsx'
import { Logo } from './Logo.jsx'
import { Magnetic } from './Magnetic.jsx'
import { WithMark } from './Mark.jsx'
import { Reveal } from './Reveal.jsx'

// Copies text, with a fallback for browsers/contexts without the Clipboard API.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

function CopyButton() {
  const [state, setState] = useState('idle') // idle | copied | failed
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function onClick() {
    const ok = await copyText(person.email)
    setState(ok ? 'copied' : 'failed')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2200)
  }

  return (
    <>
      <button type="button" className="btn btn-outline-light" onClick={onClick} data-cursor="copy">
        <span className="btn-label">{state === 'copied' ? 'Copied' : 'Copy address'}</span>
      </button>
      {/* Screen readers announce this when it changes. */}
      <span className="visually-hidden" aria-live="polite">
        {state === 'copied' && 'Email address copied to clipboard.'}
        {state === 'failed' && `Couldn't copy. The address is ${person.email}.`}
      </span>
    </>
  )
}

// Live clock in Malaysia time, updated at the start of each minute.
function Clock() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone: person.timeZone, hour: '2-digit', minute: '2-digit' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    let t
    const tick = () => {
      setTime(fmt())
      t = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
    }
    t = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
    return () => clearTimeout(t)
  }, [])
  return (
    <p className="clock">
      My time: <time>{time}</time> {person.timeZoneLabel}
    </p>
  )
}

export function Contact() {
  const s = sections.contact
  return (
    <>
      <section id="contact" className="contact" tabIndex={-1} aria-labelledby="contact-heading">
        <div className="wrap">
          <Reveal as="p" className="eyebrow" i={0}>
            {s.number} · {s.label}
          </Reveal>
          <Reveal i={1}>
            <h2 id="contact-heading" className="contact-title">
              <WithMark text={s.heading} mark={s.mark} />
            </h2>
          </Reveal>
          <Reveal as="p" className="lede" i={2}>
            {s.lede}
          </Reveal>
          <Reveal i={3} className="contact-actions">
            <Magnetic href={`mailto:${person.email}`} className="btn-light btn-large">
              {person.email}
            </Magnetic>
            <CopyButton />
          </Reveal>
          {/* Profiles: links styled as buttons (they open another site, so they stay <a>). */}
          <Reveal i={4} className="contact-profiles">
            <a className="btn btn-outline-light" href={person.github} target="_blank" rel="noopener noreferrer" data-cursor="visit">
              <span className="btn-label">
                <Logo name="GitHub" size={18} mono />
                GitHub ↗<span className="visually-hidden"> (opens in a new tab)</span>
              </span>
            </a>
            {person.linkedin && (
              <a className="btn btn-outline-light" href={person.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="visit">
                <span className="btn-label">
                  <Logo name="LinkedIn" size={18} mono />
                  LinkedIn ↗<span className="visually-hidden"> (opens in a new tab)</span>
                </span>
              </a>
            )}
          </Reveal>
        </div>
      </section>
      <footer className="footer">
        <div className="wrap footer-inner">
          <p>{person.fullName}</p>
          <p>{footer.builtWith}</p>
          <Clock />
        </div>
        <BridgeArt />
      </footer>
    </>
  )
}
