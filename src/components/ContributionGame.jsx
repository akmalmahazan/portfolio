import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { githubSection } from '../data.js'
import { fetchContributions } from '../lib/contributions.js'
import { useReducedMotionPref } from '../lib/media.js'
import { createShooter, SHADES } from '../lib/shooter.js'
import { Logo } from './Logo.jsx'

const EMPTY = { weeks: 53, cells: [] } // the blank grid shown while loading

// Your GitHub contribution squares, with a plane shooting them.
// It only runs while on screen, can be paused, and stays still under reduced motion.
// children: the "last pushed" line under the squares.
export function ContributionGame({ children }) {
  const canvasRef = useRef(null)
  const game = useRef(null)
  const inView = useInView(canvasRef)
  const reduced = useReducedMotionPref()
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [data, setData] = useState(EMPTY)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    let alive = true
    fetchContributions(githubSection.contributions)
      .then((d) => {
        if (!alive) return
        setData(d)
        setStatus('ready')
      })
      .catch(() => alive && setStatus('error'))
    return () => {
      alive = false
    }
  }, [])

  // The game draws on the canvas by itself; React only creates it and tells it when to run.
  useEffect(() => {
    const canvas = canvasRef.current
    const g = createShooter(canvas, data)
    game.current = g
    let width = canvas.clientWidth
    const ro = new ResizeObserver(() => {
      if (canvas.clientWidth === width) return
      width = canvas.clientWidth
      g.resize()
    })
    ro.observe(canvas)
    return () => {
      ro.disconnect()
      g.pause()
    }
  }, [data])

  const running = status === 'ready' && data.cells.length > 0 && inView && !paused && !reduced
  useEffect(() => {
    if (running) game.current.play()
    else game.current.pause()
  }, [running, data])

  const caption = {
    loading: 'Loading my contributions from GitHub.',
    error: "Couldn't load my contributions just now.",
    ready: data.cells.length
      ? 'Each yellow square is a day I contributed on GitHub.'
      : 'No contributions to show yet.',
  }[status]

  return (
    <div className="game">
      <div className="game-screen">
        {status === 'ready' && (
          <p className="game-row game-sync">
            <span className="status-dot" aria-hidden="true" />
            Synced from GitHub
            <Logo name="GitHub" size={18} mono />
          </p>
        )}
        <canvas ref={canvasRef} className="game-canvas" role="img" aria-label="My GitHub contribution squares, with a small plane shooting them" />
        <div className="game-row">
          {children}
          <p className="game-legend">
            Less
            {[0, ...SHADES].map((shade) => (
              <span key={shade} className="game-square" aria-hidden="true">
                <span style={{ opacity: shade }} />
              </span>
            ))}
            More
          </p>
        </div>
      </div>
      <div className="game-bar">
        <p aria-live="polite">{caption}</p>
        {status === 'ready' && data.cells.length > 0 && !reduced && (
          <button type="button" className="btn btn-ghost btn-small" onClick={() => setPaused((p) => !p)}>
            <span className="btn-label">
              {paused ? 'Play' : 'Pause'}
              <span className="visually-hidden"> the plane</span>
            </span>
          </button>
        )}
      </div>
    </div>
  )
}
