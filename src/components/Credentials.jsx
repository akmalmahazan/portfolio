import { credentials, sections } from '../data.js'
import { Logo } from './Logo.jsx'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'

function Row({ item, i }) {
  const meta = [item.issuer, item.date, item.valid].filter(Boolean)
  return (
    <Reveal as="li" i={i} className="cred">
      {item.logo && (
        <span className="cred-logo">
          <Logo name={item.logo} size={30} />
        </span>
      )}
      <div className="cred-main">
        <p className="cred-type">{item.kind === 'certification' ? 'Certification' : item.type}</p>
        <h4 className="cred-title">{item.title}</h4>
      </div>
      <div className="cred-meta">
        {meta.length > 0 && <p>{meta.join(' · ')}</p>}
        {item.verify && (
          <a className="btn btn-ghost btn-small" href={item.verify} target="_blank" rel="noopener noreferrer" data-cursor="visit">
            <span className="btn-label">
              Show credential ↗<span className="visually-hidden"> for {item.title} (opens in a new tab)</span>
            </span>
          </a>
        )}
      </div>
    </Reveal>
  )
}

export function Credentials() {
  const certs = credentials.filter((c) => c.kind === 'certification')
  const courses = credentials.filter((c) => c.kind === 'course')
  return (
    <section id="credentials" className="section" tabIndex={-1} aria-labelledby="credentials-heading">
      <div className="wrap">
        <SectionHeading id="credentials-heading" data={sections.credentials} />

        <div className="cred-group">
          <h3 className="cred-group-title">
            Certifications <span className="cred-count">{certs.length}</span>
          </h3>
          <p className="cred-group-note">Exams passed.</p>
          <ul className="cred-list">
            {certs.map((c, i) => (
              <Row key={c.title} item={c} i={i} />
            ))}
          </ul>
        </div>

        <div className="cred-group">
          <h3 className="cred-group-title">
            Courses <span className="cred-count">{courses.length}</span>
          </h3>
          <p className="cred-group-note">Training completed. Not certifications.</p>
          <ul className="cred-list">
            {courses.map((c, i) => (
              <Row key={c.title} item={c} i={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
