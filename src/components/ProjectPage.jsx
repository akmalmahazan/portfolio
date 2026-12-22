import { motion } from 'motion/react'
import { mailshieldResults, projects } from '../data.js'
import { linkHandler, projectHash } from '../lib/router.js'
import { LogoName } from './Logo.jsx'
import { Out } from './Out.jsx'
import { Preview, Print } from './Photos.jsx'

const ease = [0.16, 1, 0.3, 1]

// Renders nothing when the value is empty.
const Fact = ({ label, children }) =>
  children ? (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  ) : null

// MailShield only: the test result, and the words SHAP blamed in one real test email.
function Evidence() {
  const { figure, text, words } = mailshieldResults
  const max = words[0][1]
  return (
    <section className="evidence" aria-labelledby="h-evidence">
      <div>
        <h2 id="h-evidence">How well it works</h2>
        <p className="result"><strong>{figure}</strong> {text}</p>
      </div>
      <figure>
        <ul>
          {words.map(([word, value], i) => (
            <li key={word}>
              <span>{word}</span>
              <span className="track" aria-hidden="true">
                <motion.span
                  style={{ width: `${(value / max) * 100}%` }}
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.06, ease }}
                />
              </span>
              <span className="num">+{value.toFixed(3)}</span>
            </li>
          ))}
        </ul>
        <figcaption>The words that pushed one real test email towards phishing, measured with SHAP.</figcaption>
      </figure>
    </section>
  )
}

export function ProjectPage({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <motion.article className="case container" aria-labelledby="page-title" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
      <p><a className="back" href="#work" onClick={linkHandler('#work')}>All projects</a></p>
      <header>
        <h1 id="page-title" tabIndex={-1}>{project.title}</h1>
        <div>
          <p className="lead">{project.short}</p>
          {(project.live || project.repo) && (
            <p className="actions">
              {project.live && <Out className="btn btn--primary" href={project.live}>Open the site</Out>}
              {project.repo && <Out className="btn" href={project.repo}>See the code</Out>}
            </p>
          )}
        </div>
      </header>
      <Preview project={project} sizes="(max-width: 90rem) 94vw, 82rem" />
      <dl className="facts">
        <Fact label="Type">{project.label}</Fact>
        <Fact label="Role">{project.role}</Fact>
        <Fact label="When">{project.when}</Fact>
        <Fact label="Status">{project.status}</Fact>
        <Fact label="Built with">
          <ul className="tools">
            {project.stack.map((name) => <li key={name}><LogoName name={name} size={24} fallback={false} /></li>)}
          </ul>
        </Fact>
      </dl>
      {project.story.map(([heading, text, pictures = []]) => (
        <section className="story" key={heading}>
          <h2>{heading}</h2>
          <div>
            <p>{text}</p>
            {pictures.map(([name, alt, caption]) => (
              <figure key={name}>
                <Print src={`/img/${name}.webp`} width="960" height="540" alt={alt} />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      {project.id === 'mailshield' && <Evidence />}
      <p className="next">
        <span>Next project</span>
        <a href={projectHash(next.id)} onClick={linkHandler(projectHash(next.id))}>{next.title}</a>
      </p>
    </motion.article>
  )
}
