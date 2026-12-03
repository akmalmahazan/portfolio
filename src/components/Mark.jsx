import { useRef } from 'react'
import { useInView } from 'motion/react'

// The site's identity motif: a highlighter stroke drawn under a key phrase
// the first time it scrolls into view. The stroke is a background image whose
// width animates (see .mark in styles.css), so it follows the text across line wraps.
export function Mark({ children, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.9 })
  return (
    <span ref={ref} className={`mark ${inView ? 'is-marked' : ''} ${className}`}>
      {children}
    </span>
  )
}

// Renders `text` with the phrase `mark` wrapped in <Mark>. Used for section headings
// so data.js can say which words get highlighted.
export function WithMark({ text, mark }) {
  if (!mark || !text.includes(mark)) return text
  const [before, after] = text.split(mark)
  return (
    <>
      {before}
      <Mark>{mark}</Mark>
      {after}
    </>
  )
}
