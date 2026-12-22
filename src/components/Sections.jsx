import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { credentials, person } from '../data.js'
import { useReducedMotionPref } from '../lib/media.js'
import { linkHandler } from '../lib/router.js'
import { Logo } from './Logo.jsx'
import { Out } from './Out.jsx'
import { Backdrop, Print } from './Photos.jsx'

const ease = [0.16, 1, 0.3, 1]
const Jump = ({ to, ...rest }) => <a href={to} onClick={linkHandler(to)} {...rest} />

export function Nav() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const banner = useRef(null)
  // The bar sticks to the top the moment the banner above it has scrolled away.
  const stick = (y) => setSolid(y >= banner.current.offsetHeight)
  useMotionValueEvent(scrollY, 'change', stick)
  useEffect(() => stick(window.scrollY), [])
  return (
    <header className="top">
      <p className="banner" ref={banner}>Open to industrial training, 22 Feb to 7 Aug 2027</p>
      <div className={`bar ${solid ? 'is-solid' : ''}`}>
        <nav className="bar-in" aria-label="Main">
          <Jump className="mark" to="#top">Akmal Arif<span className="surname">&nbsp;Mahazan</span></Jump>
          <ul>
            <li><Jump to="#work">Work</Jump></li>
            <li className="wide"><Jump to="#activity">Activity</Jump></li>
            <li><Jump to="#stack">Tech stack</Jump></li>
            <li className="wide"><Jump to="#papers">Certificates</Jump></li>
            {person.resume && <li><Out href={person.resume}>Resume</Out></li>}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export function Hero() {
  const still = useReducedMotionPref()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 900], [0, -120])
  return (
    <section className="hero" aria-labelledby="h-hero">
      <Backdrop name="smoke" height="1278" priority sizes="(max-width: 50rem) 200vh, 116vw" alt="A small wooden fire lookout on a pile of boulders, with wildfire smoke rising from the valley behind it" />
      <motion.div className="hero-in" style={{ y: still ? 0 : y }}>
        <h1 id="h-hero">
          {['Akmal Arif', 'Mahazan'].map((words, i) => (
            <span className="line-mask" key={words}>
              <motion.span initial={{ y: '115%' }} animate={{ y: '0%' }} transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease }}>
                {words}{i === 0 && <>&nbsp;</>}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div className="hero-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }}>
          <p className="lead">Computer Science student working across networking, cybersecurity, cloud security and IT.</p>
          <p className="actions">
            <a className="btn btn--primary" href={`mailto:${person.email}`}>Email me</a>
            {person.resume && <Out className="btn" href={person.resume}>Resume</Out>}
            <Jump className="btn" to="#work">See my work</Jump>
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

export function About() {
  return (
    <section className="about container" aria-labelledby="h-about">
      <Print className="portrait" srcSet="/akmal-cut-480.webp 480w, /akmal-cut.webp 960w" sizes="(max-width: 50rem) 92vw, 46vw" src="/akmal-cut.webp" width="960" height="960" alt="Akmal Arif, smiling, in glasses, a dark suit and a tie" />
      <div>
        <h2 id="h-about">Networks first, then keeping them safe</h2>
        <p className="lead">I’m in my final year at UMPSA, studying computer systems and networking. I set up networks and servers, build web tools, and learn how to keep them secure, on site and in the cloud.</p>
        <dl className="facts">
          <div><dt>Results</dt><dd>Dean’s List, semesters 4 to 6</dd></div>
          <div><dt>Looking for</dt><dd>A network, security, cloud or IT team</dd></div>
          <div><dt>Where</dt><dd>KL, Selangor, Penang or Kedah</dd></div>
        </dl>
      </div>
    </section>
  )
}

// CompTIA's logo is one long word, so it needs more width to be readable.
const logoSize = { CompTIA: 76, Cisco: 52, AWS: 48 }

const Sheet = ({ caption, kind }) => (
  <table>
    <caption>{caption}</caption>
    <tbody>
      {credentials.filter((c) => c.kind === kind).map(({ title, date, verify, logo }) => (
        <tr key={title}>
          <th scope="row">
            <span className="cert">
              <Logo name={logo} size={logoSize[logo] ?? 44} />
              <span>
                {verify ? <Out href={verify}>{title}</Out> : title}
                <span className="issuer">{logo}</span>
              </span>
            </span>
          </th>
          <td>{date}</td>
        </tr>
      ))}
    </tbody>
  </table>
)

export function Papers() {
  return (
    <section className="papers" id="papers" tabIndex={-1} aria-labelledby="h-papers">
      <Backdrop name="ridges" height="1440" sizes="(max-width: 50rem) 180vh, 116vw" alt="Forested ridges fading into haze under heavy cloud" />
      <div className="container papers-in">
        <h2 id="h-papers">Exams passed, courses finished</h2>
        <div className="sheets">
          <Sheet caption="Exams passed" kind="certification" />
          <Sheet caption="Courses finished, no exam" kind="course" />
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="close" id="contact" tabIndex={-1} aria-labelledby="h-close">
      <Backdrop name="desolation" height="1707" sizes="(max-width: 50rem) 150vh, 116vw" alt="A fire lookout with its shutters propped open, on a bare summit under a dark sky" />
      <div className="container close-in">
        <div className="close-text">
          <h2 id="h-close">Have room for an&nbsp;intern?</h2>
          <p className="lead">I’m open to industrial training in networking, security, cloud or IT, from 22 Feb to 7 Aug 2027.</p>
          <p className="actions">
            <a className="btn btn--primary" href={`mailto:${person.email}`}>{person.email}</a>
            <Out className="btn" href={person.linkedin}>LinkedIn</Out>
            <Out className="btn" href={person.github}>GitHub</Out>
          </p>
        </div>
      </div>
    </section>
  )
}

const commons = 'https://commons.wikimedia.org/wiki/File:'
// The photo credits are a condition of the licence, so keep them.
export function Footer() {
  return (
    <footer className="colophon container">
      <p>{person.fullName}, Selangor, Malaysia. Built with React and Motion.</p>
      <p>
        Landscapes, cropped and turned black and white, from Wikimedia Commons under <Out href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</Out>:{' '}
        <Out href={`${commons}Hidden_Peak_Fire_Lookout_at_sunset,_with_smokey_haze_from_nearby_fires.jpg`}>Hidden Peak lookout</Out> by Nick Archibald,{' '}
        <Out href={`${commons}Three_Fingers_hike.jpg`}>Three Fingers</Out> by Wilderness trespasser,{' '}
        <Out href={`${commons}Blue_skies_over_Desolation_Peak_Lookout.jpg`}>Desolation Peak lookout</Out> by Frozenfoto.
      </p>
    </footer>
  )
}
