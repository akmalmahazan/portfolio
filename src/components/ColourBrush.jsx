import { useEffect, useRef } from 'react'

const RADIUS = 95 // the brush, in CSS pixels
const LIFE = 1600 // how long a stroke stays in colour, in milliseconds

// One soft round dab of paint, drawn once and stamped along the mouse's path.
function makeDab() {
  const dab = document.createElement('canvas')
  dab.width = dab.height = 256
  const ctx = dab.getContext('2d')
  const soft = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  soft.addColorStop(0, 'rgba(0,0,0,1)')
  soft.addColorStop(0.45, 'rgba(0,0,0,0.8)')
  soft.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = soft
  ctx.fillRect(0, 0, 256, 256)
  return dab
}

// Brushes the colour photo over the black and white one wherever the mouse has been.
//
// How it works: the canvas sits exactly on top of the grey photo. Each frame we stamp
// soft dabs along the mouse's recent path, then draw the colour photo with
// 'source-in', which only paints where there is already something: the dabs.
// Old dabs fade out, so the photo turns grey again. Nothing runs while the mouse is still.
//
// Only rendered for a real mouse with motion allowed (see Backdrop in Photos.jsx).
export function ColourBrush({ src }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const grey = canvas.previousElementSibling
    const section = canvas.closest('section')
    const ctx = canvas.getContext('2d')
    const dab = makeDab()
    const photo = new Image()
    let trail = [] // { x, y, born }, in canvas pixels, oldest first
    let last = null // where the mouse is now, or null once it has left
    let scale = 1
    let cover = null // where the photo sits on the canvas
    let frame = 0
    let gone = false

    // The same maths as CSS object-fit: cover with object-position, so both photos line up.
    function fit() {
      // The layer is shown 1.16 times bigger (see Backdrop), so draw that much sharper. Capped to stay smooth.
      scale = Math.min((window.devicePixelRatio || 1) * 1.16, 2)
      canvas.width = Math.round(canvas.offsetWidth * scale)
      canvas.height = Math.round(canvas.offsetHeight * scale)
      if (!photo.naturalWidth) return
      const size = Math.max(canvas.width / photo.naturalWidth, canvas.height / photo.naturalHeight)
      const [px, py] = getComputedStyle(grey).objectPosition.split(' ').map((v) => parseFloat(v) / 100)
      const w = photo.naturalWidth * size
      const h = photo.naturalHeight * size
      cover = { x: (canvas.width - w) * px, y: (canvas.height - h) * py, w, h }
      trail = []
      last = null
    }

    function draw(now) {
      frame = 0
      trail = trail.filter((p) => now - p.born < LIFE)
      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const stamp = (p, strength) => {
        const r = RADIUS * scale * (0.65 + 0.35 * strength)
        ctx.globalAlpha = strength
        ctx.drawImage(dab, p.x - r, p.y - r, r * 2, r * 2)
      }
      for (const p of trail) stamp(p, 1 - ((now - p.born) / LIFE) ** 2)
      if (last) stamp(last, 1)
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-in'
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(photo, cover.x, cover.y, cover.w, cover.h)
      if (trail.length) wake()
    }
    function wake() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    function move(e) {
      if (!cover || e.pointerType !== 'mouse') return
      const box = canvas.getBoundingClientRect()
      const to = { x: ((e.clientX - box.left) / box.width) * canvas.width, y: ((e.clientY - box.top) / box.height) * canvas.height }
      // A fast mouse reports far-apart positions, so fill the gap between them.
      const from = last ?? to
      const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / (RADIUS * scale * 0.3)))
      const born = performance.now()
      for (let i = 1; i <= steps; i++) trail.push({ x: from.x + ((to.x - from.x) * i) / steps, y: from.y + ((to.y - from.y) * i) / steps, born })
      last = to
      wake()
    }
    function leave() {
      last = null
      if (cover) wake()
    }

    // The colour photo only downloads once its section is close to the screen.
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      near.disconnect()
      photo.src = src
      // Unpacked ahead of time, so the first stroke doesn't stutter. If it can't load, the photo just stays grey.
      photo.decode().then(() => { if (!gone) fit() }, () => {})
    }, { rootMargin: '50%' })
    near.observe(section)
    const resized = new ResizeObserver(fit)
    resized.observe(canvas)
    section.addEventListener('pointermove', move, { passive: true })
    section.addEventListener('pointerleave', leave)
    return () => {
      near.disconnect()
      resized.disconnect()
      cancelAnimationFrame(frame)
      gone = true
      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerleave', leave)
    }
  }, [src])

  return <canvas ref={ref} aria-hidden="true" />
}
