import { useState } from 'react'
import { sections, techStack } from '../data.js'
import { LogoName } from './Logo.jsx'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'

// A slow row of logos drifting right to left, like subtitles.
//
// How the loop works: the list is rendered twice in one long track, and CSS moves
// the track left by exactly 50% (one copy's width). At that moment the second copy
// sits where the first one started, so the animation restarts without a visible jump.
// The second copy is aria-hidden, so screen readers read the list once.
//
// It moves forever, so (WCAG 2.2.2) visitors can stop it: the Pause button, hovering it,
// or the "reduce motion" setting, which shows a still, wrapped list instead.
export function TechStack() {
  const [paused, setPaused] = useState(false)

  const list = (copy) => (
    <ul className="marquee-list" aria-hidden={copy ? 'true' : undefined}>
      {techStack.map((name) => (
        <li key={name} className="marquee-item">
          <LogoName name={name} size={22} />
        </li>
      ))}
    </ul>
  )

  return (
    <section id="stack" className="section" tabIndex={-1} aria-labelledby="stack-heading">
      <div className="wrap">
        <SectionHeading id="stack-heading" data={sections.stack} />
      </div>

      <Reveal i={0}>
        <div
          className={`marquee ${paused ? 'is-paused' : ''}`}
          // About 5 seconds per tool keeps it slow, whatever the list length.
          style={{ '--marquee-duration': `${techStack.length * 5}s` }}
          role="region"
          aria-label="Tech stack"
        >
          <div className="marquee-track">
            {list(false)}
            {list(true)}
          </div>
        </div>
      </Reveal>

      <div className="wrap marquee-controls">
        <button type="button" className="btn btn-ghost btn-small marquee-toggle" onClick={() => setPaused((p) => !p)}>
          <span className="btn-label">
            {paused ? 'Play' : 'Pause'}
            <span className="visually-hidden"> the moving tech stack</span>
          </span>
        </button>
      </div>
    </section>
  )
}
