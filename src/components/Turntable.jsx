import { useRef, useState } from 'react'
import { music } from '../data.js'

// The record player in the bottom left corner. Browsers block sound until a visitor
// clicks, so it never starts by itself, and the song only downloads on the first click.
export function Turntable() {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  if (!music.file) return null

  async function toggle() {
    const song = audio.current
    if (!song.paused) return song.pause()
    if (song.error) song.load() // a failed download needs a fresh start
    song.volume = music.volume / 100
    setFailed(false)
    try {
      await song.play()
    } catch (err) {
      // AbortError only means it was paused before it had started.
      if (err.name !== 'AbortError') setFailed(true)
    }
  }

  return (
    <div className={`turntable ${playing ? 'is-playing' : ''} ${failed ? 'is-failed' : ''}`}>
      <audio ref={audio} src={music.file} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" onClick={toggle}>
        <svg viewBox="0 0 96 72" aria-hidden="true">
          <rect className="deck" x="1" y="1" width="94" height="70" />
          <circle className="platter" cx="37" cy="36" r="31" />
          <g className="record">
            <circle className="vinyl" cx="37" cy="36" r="28" />
            <circle className="groove" cx="37" cy="36" r="23" />
            <circle className="groove" cx="37" cy="36" r="18" />
            {/* Light on the grooves: without it you couldn't see the record turn. */}
            <path className="shine" d="M37 36 L28 10.5 A27 27 0 0 1 44 10 Z M37 36 L46 61.5 A27 27 0 0 1 30 62 Z" />
            <circle className="label" cx="37" cy="36" r="10" />
            <path className="mark-line" d="M31 36 H35 M39 36 H43" />
          </g>
          <circle className="pin" cx="37" cy="36" r="1.5" />
          <g className="arm">
            <path d="M82 15 V45 L76 56" />
            <path className="head" d="M77 54 L73 61" />
          </g>
          <circle className="pivot" cx="82" cy="15" r="6" />
          <circle className="pin" cx="82" cy="15" r="2" />
          <path className="slider" d="M88 46 V64 M85.5 52 H90.5" />
        </svg>
        <span className="turntable-label">{failed ? 'Didn’t load, try again' : playing ? 'Pause music' : 'Play music'}</span>
      </button>
    </div>
  )
}
