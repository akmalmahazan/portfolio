import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { songs, songVolume } from '../data.js'
import { useHydrated } from '../lib/media.js'

const YOUTUBE = 'https://www.youtube-nocookie.com'
const ENDED = 0
const PLAYING = 1
const ACTIVE = [-1, PLAYING, 3] // starting, playing or buffering

// The video's id, from a normal or a shared (youtu.be) link.
const videoId = (link) => link.match(/(?:v=|youtu\.be\/)([\w-]{11})/)?.[1]

// The music button in the nav, with its list of songs and a volume slider.
// Nothing loads from YouTube until the list is first opened.
// The page talks to the video with postMessage, so it needs no YouTube script
// (ad blockers can stop that script, which left the player black).
// YouTube requires its video to stay visible while it plays, so closing the list
// during a song shrinks it to a mini player in the corner.
export function Songs() {
  const hydrated = useHydrated() // the panel is portalled into <body>, which only exists in the browser
  const [view, setView] = useState('closed') // closed | open | mini
  const open = view === 'open'
  const [loaded, setLoaded] = useState(false)
  const [current, setCurrent] = useState(null) // index of the chosen song
  const [volume, setVolume] = useState(songVolume)
  // What YouTube's messages need to read. They arrive outside React's rendering.
  const player = useRef({ ready: false, state: null, song: null, volume: songVolume })
  const frameRef = useRef(null)
  const btnRef = useRef(null)
  const panelRef = useRef(null)

  function post(message) {
    frameRef.current?.contentWindow.postMessage(JSON.stringify({ ...message, id: 'songs', channel: 'widget' }), YOUTUBE)
  }
  const command = (func, ...args) => post({ event: 'command', func, args })

  function play(i) {
    player.current.song = i
    setCurrent(i)
    // If the video isn't ready yet, the effect below starts the chosen song.
    if (player.current.ready) command('loadVideoById', videoId(songs[i].link))
  }

  function close() {
    const { song, ready, state } = player.current
    setView(song !== null && (!ready || ACTIVE.includes(state)) ? 'mini' : 'closed')
  }

  function stop() {
    if (player.current.ready) command('pauseVideo')
    else player.current.song = null // still loading: don't start it later
    setView('closed')
    btnRef.current.focus({ preventScroll: true })
  }

  function changeVolume(e) {
    const next = Number(e.target.value)
    player.current.volume = next
    setVolume(next)
    command('unMute')
    command('setVolume', next)
  }

  useEffect(() => {
    if (!loaded) return
    const p = player.current
    const onMessage = (e) => {
      if (e.source !== frameRef.current?.contentWindow || e.origin !== YOUTUBE) return
      const { event, info } = JSON.parse(e.data)
      if (event === 'onReady' && !p.ready) {
        p.ready = true
        command('setVolume', p.volume)
        if (p.song !== null) play(p.song)
      }
      const state = info?.playerState
      if (state === undefined || state === p.state) return
      p.state = state
      if (state === PLAYING && p.song === null) {
        p.song = 0
        setCurrent(0)
      }
      // Next song; after the last one, the first again.
      if (state === ENDED) play((p.song + 1) % songs.length)
    }
    window.addEventListener('message', onMessage)
    // Keep saying hello until the video answers.
    const hello = setInterval(() => (p.ready ? clearInterval(hello) : post({ event: 'listening' })), 250)
    return () => {
      window.removeEventListener('message', onMessage)
      clearInterval(hello)
      p.ready = false
      p.state = null
    }
  }, [loaded])

  // While open: focus the first song, and close on Escape or an outside click.
  useEffect(() => {
    if (!open) return
    panelRef.current.querySelector('button').focus({ preventScroll: true })
    const onDown = (e) => {
      if (!panelRef.current.contains(e.target) && !btnRef.current.contains(e.target)) close()
    }
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      close()
      btnRef.current.focus()
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (songs.length === 0) return null

  function toggle() {
    if (open) return close()
    setLoaded(true)
    setView('open')
  }

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className="songs-trigger"
        aria-label="Songs"
        aria-expanded={open}
        aria-controls="songs"
        onClick={toggle}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M9 18V6l11-2v12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="6.5" cy="18" r="2.8" fill="currentColor" />
          <circle cx="17.5" cy="16" r="2.8" fill="currentColor" />
        </svg>
      </button>
      {/* In <body>, because the nav bar's transform would trap position: fixed. */}
      {hydrated && createPortal(
        <section id="songs" ref={panelRef} className={`songs-panel is-${view}`} aria-label="Songs" data-lenis-prevent>
          <ul className="songs-list">
            {songs.map((s, i) => (
              <li key={s.link}>
                <button type="button" className="songs-item" aria-pressed={i === current} onClick={() => play(i)}>
                  <span className="songs-artist">{s.artist}</span>
                  <span>
                    <span className="songs-title">{s.title}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="songs-video">
            {loaded && (
              <iframe
                ref={frameRef}
                src={`${YOUTUBE}/embed/${videoId(songs[0].link)}?enablejsapi=1&playsinline=1&rel=0&origin=${encodeURIComponent(location.origin)}`}
                title="YouTube player"
                allow="autoplay; encrypted-media; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )}
          </div>
          {view === 'mini' && (
            <div className="songs-mini">
              <p>{songs[current].title}</p>
              <button type="button" onClick={stop}>
                Stop
              </button>
            </div>
          )}
          <label className="songs-volume">
            Volume
            <input type="range" min="0" max="100" value={volume} onChange={changeVolume} />
          </label>
        </section>,
        document.body,
      )}
    </>
  )
}
