import { WithMark } from './Mark.jsx'
import { Reveal } from './Reveal.jsx'

// "01 · Selected work" label, a big serif heading with a highlighted phrase, and a lede.
export function SectionHeading({ id, data, level = 2 }) {
  const H = `h${level}`
  return (
    <header className="section-head">
      <Reveal as="p" className="eyebrow" i={0}>
        {data.number} · {data.label}
      </Reveal>
      <Reveal i={1}>
        <H id={id} className="section-title">
          <WithMark text={data.heading} mark={data.mark} />
        </H>
      </Reveal>
      {data.lede && (
        <Reveal as="p" className="lede" i={2}>
          {data.lede}
        </Reveal>
      )}
    </header>
  )
}
