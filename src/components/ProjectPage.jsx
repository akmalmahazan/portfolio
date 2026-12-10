import { projects } from '../data.js'
import { linkHandler, projectHash } from '../lib/router.js'
import { Preview } from './Illustrations.jsx'
import { Logo, LogoName } from './Logo.jsx'
import { Magnetic } from './Magnetic.jsx'
import { Reveal } from './Reveal.jsx'

// One row of the facts table. Renders nothing when the value is empty.
function Fact({ label, children, className }) {
  if (!children) return null
  return (
    <div className="fact">
      <dt>{label}</dt>
      <dd className={className}>{children}</dd>
    </div>
  )
}

export function ProjectPage({ project }) {
  const index = projects.findIndex((p) => p.id === project.id)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="case" aria-labelledby="page-title">
      <div className="wrap">
        <Reveal initial={false} i={0}>
          <a className="back-link" href="#work" onClick={linkHandler('#work')}>
            <span aria-hidden="true" className="back-arrow">←</span>
            All projects
          </a>
        </Reveal>

        <header className="case-head">
          <Reveal initial={false} as="p" i={1} className="pill">
            {project.label}
          </Reveal>
          <Reveal initial={false} as="h1" i={2} id="page-title" tabIndex={-1} className="case-title">
            {project.title}
          </Reveal>
          <Reveal initial={false} as="p" i={3} className="case-short">
            {project.short}
          </Reveal>
          {(project.live || project.repo) && (
            <Reveal initial={false} i={4} className="case-actions">
              {project.live && (
                <Magnetic href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary" data-cursor="visit">
                  Live site ↗<span className="visually-hidden"> (opens in a new tab)</span>
                </Magnetic>
              )}
              {project.repo && (
                <a className="btn btn-ghost" href={project.repo} target="_blank" rel="noopener noreferrer" data-cursor="visit">
                  <span className="btn-label">
                    <Logo name="GitHub" size={18} mono />
                    Code on GitHub ↗<span className="visually-hidden"> (opens in a new tab)</span>
                  </span>
                </a>
              )}
            </Reveal>
          )}
        </header>

        <Reveal i={5} className="case-facts">
          <dl className="facts">
            <Fact label="Role">{project.role}</Fact>
            <Fact label="When">{project.when}</Fact>
            <Fact label="Status" className="status-text">
              {project.status}
            </Fact>
            <Fact label="Stack">
              {project.stack.length > 0 && <ul className="chips">
                {project.stack.map((s) => (
                  <li key={s} className="chip">
                    <LogoName name={s} />
                  </li>
                ))}
              </ul>}
            </Fact>
          </dl>
        </Reveal>

        {(project.image || project.illustration) && (
          <Reveal i={6} className="case-preview">
            <Preview project={project} large />
          </Reveal>
        )}

        <div className="story">
          {project.story.map(([heading, text], i) => (
            <Reveal key={heading} i={i % 2} className="story-row">
              <h2 className="story-heading">{heading}</h2>
              <p className="story-text">{text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="next">
          <a className="next-link" href={projectHash(next.id)} data-cursor="open" onClick={linkHandler(projectHash(next.id))}>
            <span className="next-kicker">Next project →</span>
            <span className="next-title">{next.title}</span>
          </a>
        </Reveal>
      </div>
    </article>
  )
}
