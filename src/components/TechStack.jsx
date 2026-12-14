import { useState } from 'react'
import { techStack } from '../data.js'
import { LogoName } from './Logo.jsx'

// A slow row of logos drifting right to left.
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
    <ul aria-hidden={copy ? 'true' : undefined}>
      {techStack.map((name) => (
        <li key={name}><LogoName name={name} size={44} /></li>
      ))}
    </ul>
  )
  return (
    <section className="stack" id="stack" tabIndex={-1} aria-labelledby="h-stack">
      <div className="container stack-head">
        <h2 id="h-stack">Tools I’ve actually used</h2>
        <button type="button" className="btn" onClick={() => setPaused(!paused)}>
          {paused ? 'Play' : 'Pause'}<span className="visually-hidden"> the moving logos</span>
        </button>
      </div>
      <div className={`marquee ${paused ? 'is-paused' : ''}`}>
        <div className="marquee-track" style={{ '--marquee-duration': `${techStack.length * 3}s` }}>
          {list(false)}
          {list(true)}
        </div>
      </div>
    </section>
  )
}
