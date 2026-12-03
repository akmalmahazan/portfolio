import { useRef } from 'react'
import { useInView } from 'motion/react'
import { bridgeCols, bridgeHorizon, bridgeRows } from '../footerArt.js'

// A few cable characters twinkle. They're picked by a fixed rule (not Math.random),
// so the same ones twinkle on every visit and the server and browser always agree.
const pick = (r, c) => ((r * 73856093) ^ (c * 19349663)) % 17 === 0

// Splits one row into plain text and the twinkling <span>s.
function Row({ text, r }) {
  const parts = []
  let at = 0
  for (let c = 0; c < text.length; c++) {
    if ((text[c] === '/' || text[c] === '\\') && pick(r, c)) {
      parts.push(text.slice(at, c))
      // Each one has its own delay, so they twinkle out of step.
      parts.push(
        <span key={c} className="twinkle" style={{ '--delay': `${((r * 7 + c * 3) % 50) / 10}s` }}>
          {text[c]}
        </span>,
      )
      at = c + 1
    }
  }
  parts.push(text.slice(at) + '\n')
  // --glow (0 to 1) tints the row towards the sunset colour in CSS.
  return (
    <span className="bridge-row" style={{ '--glow': glow(r).toFixed(2) }}>
      {parts}
    </span>
  )
}

// The sunset glow is strongest where the bridge meets the water, fading up into
// the sky and down through the reflection.
function glow(r) {
  if (r <= bridgeHorizon) return (r / bridgeHorizon) ** 1.6
  const below = (r - bridgeHorizon) / (bridgeRows.length - bridgeHorizon)
  return 0.75 * (1 - below)
}

// The Penang Bridge at sunset, in characters, along the bottom of the footer.
// The twinkle runs a few slow cycles when the footer scrolls into view, then stops.
// Purely decorative, so screen readers skip it.
export function BridgeArt() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  return (
    <div ref={ref} className={`bridge ${inView ? 'is-twinkling' : ''}`} aria-hidden="true">
      <pre className="bridge-art" style={{ '--cols': bridgeCols }}>
        {bridgeRows.map((text, r) => (
          <Row key={r} text={text} r={r} />
        ))}
      </pre>
    </div>
  )
}
