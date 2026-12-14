import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { githubSection, person } from '../data.js'
import { axisTop, showDate, smoothPath, summarise } from '../lib/activity.js'
import { useReducedMotionPref } from '../lib/media.js'
import { Logo } from './Logo.jsx'
import { Out } from './Out.jsx'

const TEN_MINUTES = 10 * 60 * 1000
const DAYS_URL = `https://github-contributions-api.jogruber.de/v4/${githubSection.user}?y=last`
const REPOS_URL = `https://api.github.com/users/${githubSection.user}/repos?sort=pushed&per_page=8`

const toDays = (data) => {
  if (!data.contributions?.length) throw new Error('No days in the answer')
  return data.contributions
}
const toRepos = (data) =>
  data
    .filter((r) => !r.fork && !githubSection.exclude.includes(r.name))
    .slice(0, githubSection.show)
    .map((r) => ({ name: r.name, url: r.html_url, description: r.description, language: r.language, pushedAt: r.pushed_at }))

// Fetches JSON and keeps it for ten minutes in this tab, so going to a project page
// and back doesn't ask again (GitHub allows 60 requests an hour per visitor).
function useLive(url, pick) {
  const [state, setState] = useState({ status: 'loading' })
  const load = useCallback(async () => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(url))
      if (cached && Date.now() - cached.at < TEN_MINUTES) return setState({ status: 'ready', data: cached.data })
    } catch {
      /* bad or blocked storage: fetch instead */
    }
    setState({ status: 'loading' })
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(12_000) })
      if (!res.ok) throw new Error(`Answered ${res.status}`)
      const data = pick(await res.json())
      setState({ status: 'ready', data })
      try {
        sessionStorage.setItem(url, JSON.stringify({ at: Date.now(), data }))
      } catch {
        /* storage is full or blocked: it still shows */
      }
    } catch {
      setState({ status: 'error' })
    }
  }, [url, pick])
  useEffect(() => {
    load()
  }, [load])
  return { ...state, retry: load }
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

function Waiting({ status, retry, loading, error }) {
  return (
    <div className="waiting" role="status">
      <p>{status === 'error' ? error : loading}</p>
      {status === 'error' && <button type="button" className="btn" onClick={retry}>Try again</button>}
    </div>
  )
}

// x and y are percentages of the box around it. Past the middle it opens to the left.
const Tip = ({ x, y, day }) => (
  <p className={`tip ${x > 50 ? 'is-left' : ''}`} style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">
    <strong>{day.count}</strong> on {showDate(day.date)}
  </p>
)

// The SVG stretches to fit, so every label is HTML placed by percentage and stays readable on a phone.
function Line({ days, best }) {
  const still = useReducedMotionPref()
  const [at, setAt] = useState(null)
  const { top, step } = axisTop(best?.count ?? 0)
  const x = (i) => (i / (days.length - 1)) * 100
  const y = (count) => 100 - (count / top) * 100
  const path = smoothPath(days.map((d, i) => [x(i), y(d.count)]))
  const shown = at ?? (best ? days.indexOf(best) : null)

  const follow = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const i = Math.round(((e.clientX - box.left) / box.width) * (days.length - 1))
    setAt(Math.min(days.length - 1, Math.max(0, i)))
  }

  return (
    <div className="line-chart" role="img" aria-label={`Contributions per day over the last 90 days.${best ? ` The most was ${best.count} on ${showDate(best.date)}.` : ''}`}>
      {/* The box watches for the scroll, not the line: a fully clipped line never counts as on screen. */}
      <motion.div className="plot" initial={still ? false : 'hidden'} whileInView="drawn" viewport={{ once: true, amount: 0.4 }} onPointerDown={follow} onPointerMove={follow} onPointerLeave={() => setAt(null)}>
        {Array.from({ length: top / step + 1 }, (_, i) => i * step).map((n) => (
          <span key={n} className="grid-y" style={{ top: `${y(n)}%` }}><span>{n}</span></span>
        ))}
        {days.map((d, i) => d.date.endsWith('-01') && (
          <span key={d.date} className="grid-x" style={{ left: `${x(i)}%` }}><span>{showDate(d.date, { month: 'short' })}</span></span>
        ))}
        <motion.svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          variants={{ hidden: { clipPath: 'inset(-5% 100% -5% 0%)' }, drawn: { clipPath: 'inset(-5% 0% -5% 0%)' } }}
          transition={{ duration: still ? 0 : 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <path className="area" d={`${path}L100,100L0,100Z`} />
          <path className="stroke" d={path} />
        </motion.svg>
        {shown !== null && (
          <>
            {at !== null && <span className="cross" style={{ left: `${x(at)}%` }} />}
            <span className="dot" style={{ left: `${x(shown)}%`, top: `${y(days[shown].count)}%` }} />
            <Tip x={x(shown)} y={y(days[shown].count)} day={days[shown]} />
          </>
        )}
      </motion.div>
    </div>
  )
}

function Year({ days, total, longest }) {
  const [at, setAt] = useState(null)
  const first = new Date(days[0].date).getUTCDay() // 0 is Sunday, the top row
  const weeks = Math.ceil((first + days.length) / 7)
  const find = (e) => setAt(e.target.dataset.i ? Number(e.target.dataset.i) : null)
  return (
    <div className="year">
      <p><strong>{plural(total, 'contribution')} in the last year.</strong> Longest streak: {plural(longest, 'day')}.</p>
      <div className="squares-box">
        <div className="squares" role="img" aria-label="One square per day for the last year, brighter on busier days" onPointerDown={find} onPointerMove={find} onPointerLeave={() => setAt(null)}>
          {days.map((d, i) => (
            <span key={d.date} data-i={i} data-level={d.level} style={i === 0 ? { gridRowStart: first + 1 } : undefined} />
          ))}
        </div>
        {at !== null && <Tip x={((Math.floor((first + at) / 7) + 0.5) / weeks) * 100} y={(((first + at) % 7) / 7) * 100} day={days[at]} />}
      </div>
      <p className="scale" aria-hidden="true">
        Less {[0, 1, 2, 3, 4].map((n) => <span key={n} data-level={n} />)} More
      </p>
    </div>
  )
}

function Panel({ days }) {
  const s = useMemo(() => summarise(days), [days])
  const figures = [
    [s.total, 'contributions in 90 days'],
    [s.activeDays, 'active days'],
    [s.best?.count ?? 0, s.best ? `best day, ${showDate(s.best.date)}` : 'best day'],
    [s.streak, s.streak === 1 ? 'day, current streak' : 'days, current streak'],
  ]
  return (
    <>
      <p className="synced"><span className="synced-dot" aria-hidden="true" />Synced from GitHub<Logo name="GitHub" size={20} mono /></p>
      <dl className="figures">
        {figures.map(([n, label]) => (
          <div key={label}><dt>{label}</dt><dd>{n}</dd></div>
        ))}
      </dl>
      <Line days={s.recent} best={s.best} />
      <Year days={days} total={s.yearTotal} longest={s.longest} />
      <details className="numbers">
        <summary>See the last 90 days as numbers</summary>
        <ul>
          {s.recent.filter((d) => d.count).reverse().map((d) => <li key={d.date}>{showDate(d.date)}: <strong>{d.count}</strong></li>)}
        </ul>
      </details>
    </>
  )
}

// "today", "3 days ago", then the date after a week.
function ago(iso) {
  const days = Math.floor((Date.now() - new Date(iso)) / 86_400_000)
  if (days < 1) return 'today'
  if (days < 7) return days === 1 ? 'yesterday' : `${days} days ago`
  return `on ${showDate(iso)}`
}

export function Activity() {
  const days = useLive(DAYS_URL, toDays)
  const repos = useLive(REPOS_URL, toRepos)
  return (
    <section className="activity container" id="activity" tabIndex={-1} aria-labelledby="h-activity">
      <div className="activity-head">
        <h2 id="h-activity">Latest pushes</h2>
        <Out className="btn" href={person.github}>See my GitHub</Out>
      </div>
      <div className="panel">
        {days.status === 'ready' ? <Panel days={days.data} /> : <Waiting {...days} loading="Getting my activity from GitHub" error="My GitHub activity didn’t load." />}
      </div>
      {repos.status === 'ready' ? (
        <ul className="repos">
          {repos.data.map((r) => (
            <li key={r.name}>
              <h3><Out href={r.url}>{r.name}</Out></h3>
              <p>{r.description || 'No description yet.'}</p>
              <p className="repo-meta">
                {r.language && <span><Logo name={r.language} size={18} fallback={false} />{r.language}</span>}
                <time dateTime={r.pushedAt}>Pushed {ago(r.pushedAt)}</time>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="repos-wait"><Waiting {...repos} loading="Getting my latest repositories" error="My repositories didn’t load. They’re all on my GitHub." /></div>
      )}
    </section>
  )
}
