import { motion } from 'motion/react'
import { mailshieldResults, projects } from '../data.js'
import { linkHandler, projectHash } from '../lib/router.js'
import { Out } from './Out.jsx'
import { Preview } from './Photos.jsx'

// The link's ::after covers the whole card, so a click anywhere opens the project's page.
function ReadMore({ project }) {
  const hash = projectHash(project.id)
  return (
    <a id={`read-${project.id}`} className="read" href={hash} onClick={linkHandler(hash)}>
      Read more<span className="visually-hidden"> about {project.title}</span>
    </a>
  )
}

function Card({ project, sizes }) {
  return (
    <motion.li
      className="card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <Preview project={project} sizes={sizes} />
      <h3>{project.title}</h3>
      <p>{project.short}</p>
      <p className="card-links">
        <ReadMore project={project} />
        {project.live && <Out href={project.live}>Open the site</Out>}
      </p>
    </motion.li>
  )
}

export function Work() {
  const [first, ...rest] = projects
  return (
    <section className="work container" id="work" tabIndex={-1} aria-labelledby="h-work">
      <h2 id="h-work">Things I&nbsp;built</h2>
      <article className="card card-first">
        <Preview project={first} sizes="(max-width: 90rem) 94vw, 82rem" />
        <div className="card-first-text">
          <div>
            <h3>{first.title}</h3>
            <p className="lead">{first.short}</p>
            <p className="card-links"><ReadMore project={first} /></p>
          </div>
          <p className="result">
            <strong>{mailshieldResults.figure}</strong> {mailshieldResults.text}
          </p>
        </div>
      </article>
      <ul className="cards cards-2">
        {rest.slice(0, 2).map((p) => <Card key={p.id} project={p} sizes="(max-width: 50rem) 94vw, 41rem" />)}
      </ul>
      <ul className="cards cards-3">
        {rest.slice(2).map((p) => <Card key={p.id} project={p} sizes="(max-width: 50rem) 94vw, 27rem" />)}
      </ul>
    </section>
  )
}
