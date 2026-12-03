// A tiny canvas game that plays itself: a plane flies under your contribution squares and
// shoots them. A level 4 square takes 4 hits. When all are gone they come back, and the
// plane works its way back in the other direction.
//
// createShooter(canvas, { weeks, cells }) → { play, pause, resize }
const SHOT_EVERY = 0.5 // seconds between shots
const SHOT_SPEED = 240 // px per second
const EDGE = 16 // px kept free at each side, so the wings fit under the first and last column
export const SHADES = [0.34, 0.54, 0.78, 1] // how yellow each level is

// Right half of the plane, nose up. The left half is its mirror.
const HALF = [[0, -1], [0.13, -0.6], [0.16, -0.18], [0.86, 0.34], [0.86, 0.54], [0.16, 0.34], [0.13, 0.64], [0.38, 0.84], [0.38, 0.98], [0, 0.88]]
const PLANE = [...HALF, ...HALF.slice(1, -1).reverse().map(([x, y]) => [-x, y])]

export function createShooter(canvas, { weeks, cells }) {
  const ctx = canvas.getContext('2d')
  const css = getComputedStyle(canvas)
  const color = (name) => css.getPropertyValue(name).trim()
  const colors = { mark: color('--mark'), paper: color('--paper'), empty: color('--line-dark'), flame: '#e9b45a' }

  let W, H, pitch, shown, plane
  let squares = []
  let queue = []
  let shots = []
  let sparks = []
  let direction = 1
  let wait = 0
  let cooldown = 0
  let frame = 0
  let last = 0

  const colX = (week) => EDGE + (week - (weeks - shown) + 0.5) * pitch
  const rowY = (day) => (day + 0.5) * pitch

  function reload() {
    squares = cells.filter((c) => c.week >= weeks - shown).map((c) => ({ ...c, hp: c.level, toFire: c.level, fade: 0 }))
    // One column at a time; in a column, the lowest square first, because shots come from below.
    queue = [...squares].sort((a, b) => (a.week - b.week) * direction || b.day - a.day)
  }

  function resize() {
    W = canvas.clientWidth
    shown = Math.min(weeks, Math.floor((W - EDGE * 2) / 11)) // narrow screens show the most recent weeks
    pitch = (W - EDGE * 2) / shown
    H = Math.round(pitch * 7 + 92)
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.style.height = `${H}px`
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    plane = { x: W / 2, y: H - 26, size: Math.min(24, Math.max(17, pitch * 1.1)), bank: 0 }
    shots = []
    sparks = []
    wait = 0
    reload()
    squares.forEach((s) => (s.fade = 1))
    draw()
  }

  function step(dt) {
    squares.forEach((s) => (s.fade = Math.min(1, s.fade + dt * 2.5)))
    cooldown -= dt

    const target = queue[0]
    let move = 0
    if (wait > 0) {
      wait -= dt
      if (wait <= 0) {
        direction *= -1
        reload()
        wait = 0
        cooldown = 0.9
      }
    } else if (target) {
      const gap = colX(target.week) - plane.x
      const speed = Math.max(70, W * 0.15) * Math.min(1, Math.abs(gap) / 50 + 0.12)
      move = Math.sign(gap) * Math.min(Math.abs(gap), speed * dt)
      plane.x += move
      if (Math.abs(gap) < 1 && cooldown <= 0) {
        shots.push({ x: plane.x, y: plane.y - plane.size, target })
        cooldown = SHOT_EVERY
        if (--target.toFire === 0) queue.shift()
      }
    } else if (!shots.length && squares.length) {
      wait = 1.6
    }
    // Lean into the direction of travel.
    plane.bank += ((dt ? move / dt / 250 : 0) - plane.bank) * Math.min(1, dt * 10)

    shots = shots.filter((s) => {
      s.y -= SHOT_SPEED * dt
      const edge = rowY(s.target.day) + pitch * 0.4
      if (s.y > edge) return true
      s.target.hp--
      for (let i = 0; i < 5; i++) {
        const angle = Math.PI * (0.15 + 0.175 * i)
        sparks.push({ x: s.x, y: edge, vx: Math.cos(angle) * 60, vy: Math.sin(angle) * 60, life: 1 })
      }
      return false
    })
    sparks = sparks.filter((s) => {
      s.x += s.vx * dt
      s.y += s.vy * dt
      s.life -= dt * 3
      return s.life > 0
    })
  }

  function square(week, day) {
    const size = pitch * 0.76
    ctx.beginPath()
    ctx.roundRect(colX(week) - size / 2, rowY(day) - size / 2, size, size, size * 0.2)
    ctx.fill()
  }

  function draw(time = 0) {
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = colors.empty
    ctx.globalAlpha = 0.6
    for (let w = weeks - shown; w < weeks; w++) for (let d = 0; d < 7; d++) square(w, d)

    ctx.fillStyle = colors.mark
    for (const s of squares) {
      if (s.hp <= 0) continue
      ctx.globalAlpha = SHADES[s.hp - 1] * s.fade
      square(s.week, s.day)
    }
    ctx.globalAlpha = 1
    for (const s of shots) ctx.fillRect(s.x - 1.5, s.y, 3, 9)
    for (const s of sparks) {
      ctx.globalAlpha = s.life
      ctx.fillRect(s.x - 1, s.y - 1, 2.5, 2.5)
    }
    ctx.globalAlpha = 1

    ctx.save()
    ctx.translate(plane.x, plane.y)
    ctx.rotate(plane.bank * 0.22)
    ctx.scale(plane.size, plane.size)
    ctx.fillStyle = colors.flame
    const flame = 1.2 + 0.12 * Math.sin(time / 45)
    ctx.beginPath()
    ctx.moveTo(-0.13, 0.86)
    ctx.lineTo(0, flame)
    ctx.lineTo(0.13, 0.86)
    ctx.fill()
    ctx.fillStyle = colors.paper
    ctx.beginPath()
    PLANE.forEach(([x, y]) => ctx.lineTo(x, y))
    ctx.fill()
    ctx.restore()
  }

  function loop(now) {
    // Cap the step, so coming back to a sleeping tab doesn't make everything jump.
    step(Math.min(0.04, (now - last) / 1000))
    last = now
    draw(now)
    frame = requestAnimationFrame(loop)
  }

  resize()
  return {
    resize,
    play() {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(loop)
    },
    pause() {
      cancelAnimationFrame(frame)
      frame = 0
    },
  }
}
