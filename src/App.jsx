import { useLayoutEffect, useRef } from 'react'
import { MotionConfig } from 'motion/react'
import { person, projects } from './data.js'
import { memory, useHash } from './lib/router.js'
import { useFancyPointer } from './lib/media.js'
import { scrollToSection, scrollToSectionSettled, scrollToY, useSmoothScroll } from './lib/scroll.js'
import { BackToTop } from './components/BackToTop.jsx'
import { Contact } from './components/Contact.jsx'
import { Credentials } from './components/Credentials.jsx'
import { Cursor } from './components/Cursor.jsx'
import { Footer } from './components/Footer.jsx'
import { GitHub } from './components/GitHub.jsx'
import { Hero } from './components/Hero.jsx'
import { Nav } from './components/Nav.jsx'
import { ProjectPage } from './components/ProjectPage.jsx'
import { TechStack } from './components/TechStack.jsx'
import { Work } from './components/Work.jsx'

// The home title comes from index.html (no document while the page is pre-built).
const HOME_TITLE = typeof document === 'undefined' ? '' : document.title

export default function App() {
  useSmoothScroll()
  const fancy = useFancyPointer()
  const hash = useHash()

  // "#case-<id>" → that project; anything else (or an unknown id) → home.
  const project = hash.startsWith('#case-') ? projects.find((p) => `#case-${p.id}` === hash) : null
  const page = project ? project.id : 'home'

  // Runs after every route change, before the browser paints.
  const prev = useRef({ page: null })
  useLayoutEffect(() => {
    const from = prev.current.page
    const pageChanged = from !== page
    const firstLoad = from === null
    const viaLink = memory.viaLink
    memory.viaLink = false
    prev.current = { page }

    if (project) {
      document.title = `${project.title} · ${person.name}`
      if (pageChanged) {
        scrollToY(0, { immediate: true })
        if (!firstLoad) document.getElementById('page-title')?.focus({ preventScroll: true })
      }
      return
    }

    document.title = HOME_TITLE
    const sectionId = hash.slice(1)
    const savedY = history.state?.y
    if (pageChanged && !firstLoad && !viaLink && typeof savedY === 'number') {
      // Back button from a project page: return to where you were and focus that project's link.
      scrollToY(savedY, { immediate: true })
      document.getElementById(`read-${from}`)?.focus({ preventScroll: true })
    } else if (sectionId && document.getElementById(sectionId)) {
      // A section link: jump straight there when arriving from another page, glide otherwise.
      if (pageChanged) scrollToSectionSettled(sectionId)
      else scrollToSection(sectionId)
    } else if (!pageChanged || viaLink) {
      scrollToY(0, { immediate: pageChanged })
    }
  }, [hash, page, project])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav onHome={!project} />
      <main id="main" tabIndex={-1}>
        {project ? (
          <ProjectPage key={project.id} project={project} />
        ) : (
          <>
            <Hero />
            <Work />
            <TechStack />
            <Credentials />
            <GitHub />
          </>
        )}
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      {fancy && <Cursor />}
    </MotionConfig>
  )
}
