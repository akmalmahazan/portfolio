import { useRef } from 'react'
import { motion, useSpring } from 'motion/react'
import { projects, sections } from '../data.js'
import { useFancyPointer } from '../lib/media.js'
import { linkHandler, projectHash } from '../lib/router.js'
import { Preview } from './Illustrations.jsx'
import { LogoName } from './Logo.jsx'
import { Magnetic } from './Magnetic.jsx'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'

const TILT = 4 // max degrees
const SPRING = { stiffness: 180, damping: 20, mass: 0.6 }

function ProjectCard({ project }) {
  const fancy = useFancyPointer()
  const ref = useRef(null)
  const rotateX = useSpring(0, SPRING)
  const rotateY = useSpring(0, SPRING)

  function onPointerMove(e) {
    if (!fancy || e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width // 0..1
    const py = (e.clientY - r.top) / r.height
    rotateY.set((px - 0.5) * 2 * TILT)
    rotateX.set(-(py - 0.5) * 2 * TILT)
    // The sheen reads these CSS variables, so it follows the pointer without a re-render.
    ref.current.style.setProperty('--sx', `${px * 100}%`)
    ref.current.style.setProperty('--sy', `${py * 100}%`)
  }
  function onPointerLeave() {
    rotateX.set(0)
    rotateY.set(0)
  }

  const hash = projectHash(project.id)
  return (
    <motion.article
      ref={ref}
      className="card"
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-labelledby={`card-title-${project.id}`}
    >
      <div className="card-sheen" aria-hidden="true" />
      <Preview project={project} />
      <div className="card-body">
        <p className="pill">{project.label}</p>
        <h3 id={`card-title-${project.id}`} className="card-title">
          {project.title}
        </h3>
        <p className="card-short">{project.short}</p>
        {project.stack.length > 0 && <ul className="chips" aria-label="Stack">
          {project.stack.slice(0, 4).map((s) => (
            <li key={s} className="chip">
              <LogoName name={s} />
            </li>
          ))}
        </ul>}
        <div className="card-actions">
          <a
            id={`read-${project.id}`}
            className="text-link"
            href={hash}
            data-cursor="read"
            onClick={linkHandler(hash)}
          >
            Read more<span className="visually-hidden"> about {project.title}</span>
          </a>
          {project.live && (
            <Magnetic href={project.live} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-small" data-cursor="visit">
              Live site ↗<span className="visually-hidden"> (opens in a new tab)</span>
            </Magnetic>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export function Work() {
  return (
    <section id="work" className="section" tabIndex={-1} aria-labelledby="work-heading">
      <div className="wrap">
        <SectionHeading id="work-heading" data={sections.work} />
        <ul className="cards">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.id} i={i % 3} className="cards-item">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
