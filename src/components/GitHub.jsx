import { useCallback, useEffect, useState } from 'react'
import { githubSection, person, sections } from '../data.js'
import { ContributionGame } from './ContributionGame.jsx'
import { Logo } from './Logo.jsx'
import { Reveal } from './Reveal.jsx'
import { SectionHeading } from './SectionHeading.jsx'

const URL = `https://api.github.com/users/${person.githubUser}/repos?sort=pushed&per_page=8`
const CACHE_KEY = 'gh-repos-v1'
const TEN_MINUTES = 10 * 60 * 1000

// Fetches your latest public repos. Returns { status: 'loading' | 'error' | 'ready', repos, retry }.
function useRepos() {
  const [state, setState] = useState({ status: 'loading', repos: [] })

  const load = useCallback(async ({ force = false } = {}) => {
    // 1. Try the cache first (survives reloads for this tab, for 10 minutes).
    if (!force) {
      try {
        const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY))
        if (cached && Date.now() - cached.at < TEN_MINUTES) {
          setState({ status: 'ready', repos: cached.repos })
          return
        }
      } catch {
        /* bad cache: ignore and fetch */
      }
    }
    // 2. Fetch from GitHub.
    setState({ status: 'loading', repos: [] })
    try {
      const res = await fetch(URL, { headers: { Accept: 'application/vnd.github+json' } })
      if (!res.ok) throw new Error(`GitHub answered ${res.status}`)
      const data = await res.json()
      const repos = data
        .filter((r) => !r.fork && !githubSection.exclude.includes(r.name))
        .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
        .slice(0, githubSection.show)
        .map((r) => ({
          id: r.id,
          name: r.name,
          url: r.html_url,
          description: r.description,
          language: r.language,
          pushedAt: r.pushed_at,
        }))
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos }))
      setState({ status: 'ready', repos })
    } catch {
      setState({ status: 'error', repos: [] })
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { ...state, retry: () => load({ force: true }) }
}

// "today", "3 days ago", then an absolute date after a week.
function ago(iso, now = new Date()) {
  const then = new Date(iso)
  const days = Math.floor((now - then) / 86_400_000)
  if (days < 1) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 7) return `${days} days ago`
  return `on ${then.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`
}

function ProfileLink({ children = 'See all repositories on GitHub ↗' }) {
  return (
    <a className="text-link with-logo" href={person.github} target="_blank" rel="noopener noreferrer" data-cursor="visit">
      <Logo name="GitHub" size={16} mono />
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}

export function GitHub() {
  const { status, repos, retry } = useRepos()

  return (
    <section id="github" className="section" tabIndex={-1} aria-labelledby="github-heading">
      <div className="wrap">
        <SectionHeading id="github-heading" data={sections.github} />
        <ContributionGame>
          {repos.length > 0 && (
            <p>
              Last pushed to{' '}
              <a className="game-repo" href={repos[0].url} target="_blank" rel="noopener noreferrer" data-cursor="visit">
                {repos[0].name}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>{' '}
              {ago(repos[0].pushedAt)}
            </p>
          )}
        </ContributionGame>

        <div aria-live="polite" aria-busy={status === 'loading'}>
          {status === 'loading' && (
            <>
              <p className="visually-hidden">Loading repositories from GitHub</p>
              <ul className="repos" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <li key={i} className="repo repo-skeleton">
                    <span className="sk sk-title" />
                    <span className="sk sk-line" />
                    <span className="sk sk-line short" />
                    <span className="sk sk-meta" />
                  </li>
                ))}
              </ul>
            </>
          )}

          {status === 'error' && (
            <div className="state-box">
              <p className="state-title">Couldn't reach GitHub just now.</p>
              <p>It may be a network hiccup or GitHub's rate limit. My repositories are still on my profile.</p>
              <div className="state-actions">
                <button type="button" className="btn btn-ghost btn-small" onClick={retry}>
                  <span className="btn-label">Try again</span>
                </button>
                <ProfileLink>Open my GitHub profile ↗</ProfileLink>
              </div>
            </div>
          )}

          {status === 'ready' && repos.length === 0 && (
            <div className="state-box">
              <p className="state-title">No public repositories to show yet.</p>
              <p>New work will appear here as soon as it's pushed.</p>
              <div className="state-actions">
                <ProfileLink>Open my GitHub profile ↗</ProfileLink>
              </div>
            </div>
          )}

          {status === 'ready' && repos.length > 0 && (
            <>
              <ul className="repos">
                {repos.map((r, i) => (
                  <Reveal as="li" key={r.id} i={i} className="repo">
                    <h3 className="repo-name">
                      <a href={r.url} target="_blank" rel="noopener noreferrer" data-cursor="visit">
                        {r.name}
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                    </h3>
                    <p className={`repo-desc ${r.description ? '' : 'is-empty'}`}>{r.description || 'No description yet'}</p>
                    <p className="repo-meta">
                      {r.language && (
                        <span className="repo-lang">
                          <Logo name={r.language} fallback={false} />
                          {r.language}
                        </span>
                      )}
                      <time dateTime={r.pushedAt}>Pushed {ago(r.pushedAt)}</time>
                    </p>
                  </Reveal>
                ))}
              </ul>
              <p className="repos-more">
                <ProfileLink />
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
