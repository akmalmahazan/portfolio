import { motion } from 'motion/react'

// One drawing for each project that has no screenshot. They all share the site's
// world: the same night ridges and lookout huts, pale lines, and one amber light.
const W = 640
const H = 360
const ease = [0.16, 1, 0.3, 1]
const once = { once: true, amount: 0.5 }

// A jagged ridge line. The same seed always gives the same ridge, so the
// pre-built HTML and the browser draw identical shapes.
function ridge(seed, base, height) {
  const points = []
  for (let i = 0; i <= 16; i++) {
    const wave = Math.sin(i * 0.55 + seed) * 0.6 + Math.sin(i * 1.7 + seed * 2.3) * 0.3 + Math.sin(i * 4.1 + seed) * 0.12
    points.push(`${i * 40},${(base - wave * height).toFixed(1)}`)
  }
  return `M0,${H} L${points.join(' L')} L${W},${H} Z`
}

// behind: anything that should sit between the far ridge and the near one.
function Scene({ seed, behind, children }) {
  return (
    <svg className="scene" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <rect width={W} height={H} fill="var(--night-1)" />
      <path d={ridge(seed, 215, 42)} fill="var(--night-2)" />
      {behind}
      <path d={ridge(seed + 2, 262, 34)} fill="var(--night-3)" />
      {children}
    </svg>
  )
}

// A lookout hut. x, y is the middle of its floor.
function Hut({ x, y, s = 1, lit = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-18 0 L-22 26 M18 0 L22 26 M-19 8 L20 20 M19 8 L-20 20" className="line" />
      <path d="M-24 0 V-24 H24 V0 Z" fill="var(--night-1)" className="line" />
      <path d="M-32 -24 L0 -44 L32 -24 Z" fill="var(--night-4)" className="line" />
      <rect x="-16" y="-19" width="32" height="11" fill={lit ? 'var(--color-accent)' : 'var(--night-4)'} />
    </g>
  )
}

const Draw = ({ d, className = 'line', delay = 0, duration = 1.2 }) => (
  <motion.path d={d} className={className} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={once} transition={{ duration, delay, ease }} />
)

const Glow = ({ x, y, r = 5, delay = 0 }) => (
  <motion.circle cx={x} cy={y} r={r} fill="var(--color-accent)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={once} transition={{ duration: 0.4, delay }} />
)

// One router, three switches: a big mast wired to three small ones.
function Masts() {
  const mast = (x, top, foot) => `M${x} ${top} L${x - 13} ${foot} M${x} ${top} L${x + 13} ${foot} M${x - 5} ${top + 28} L${x + 9} ${top + 54} M${x + 5} ${top + 28} L${x - 9} ${top + 54}`
  return (
    <Scene seed={1.1}>
      <path d={`${mast(320, 78, 250)} ${mast(110, 158, 262)} ${mast(470, 150, 262)} ${mast(570, 176, 270)}`} className="line" />
      <Draw d="M320 78 Q215 160 110 158" />
      <Draw d="M320 78 Q395 148 470 150" delay={0.15} />
      <Draw d="M320 78 Q450 190 570 176" delay={0.3} />
      <circle cx="110" cy="158" r="4" fill="var(--color-ink)" />
      <circle cx="470" cy="150" r="4" fill="var(--color-ink)" />
      <circle cx="570" cy="176" r="4" fill="var(--color-ink)" />
      <Glow x={320} y={78} r={7} />
    </Scene>
  )
}

// A searchlight crosses the valley and picks out five weak spots.
function Searchlight() {
  const spots = [[318, 238], [392, 262], [452, 226], [520, 270], [586, 246]]
  return (
    <Scene seed={3.4}>
      <motion.path d="M112 150 L640 176 L640 330 Z" fill="var(--color-ink)" initial={{ opacity: 0 }} whileInView={{ opacity: 0.13 }} viewport={once} transition={{ duration: 0.9 }} />
      <Hut x={96} y={168} s={1.5} />
      {spots.map(([x, y], i) => (
        <Glow key={x} x={x} y={y} delay={0.5 + i * 0.12} />
      ))}
    </Scene>
  )
}

// Two huts on two peaks. The message travels between them, locked.
function Signal() {
  return (
    <Scene seed={5.2}>
      <Hut x={120} y={190} s={1.4} lit />
      <Hut x={520} y={190} s={1.4} lit />
      <Draw d="M150 124 Q320 20 490 124" className="line dash" />
      <motion.g initial={{ opacity: 0, x: -110, y: 34 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={once} transition={{ duration: 1.2, delay: 0.2, ease }}>
        <rect x="302" y="58" width="36" height="28" fill="var(--color-accent)" />
        <path d="M309 58 V50 a11 11 0 0 1 22 0 V58" className="line amber" />
        <path d="M320 68 V76" stroke="var(--night-1)" strokeWidth="3" />
      </motion.g>
    </Scene>
  )
}

// A village of 37 houses, one for each member. A lit window means they have paid.
function Village() {
  const houses = Array.from({ length: 37 }, (_, i) => {
    const row = i < 11 ? 0 : i < 23 ? 1 : 2
    const n = [11, 12, 14][row]
    const at = i - [0, 11, 23][row]
    return { x: 46 + (at + 0.5) * (548 / n), y: 186 + row * 54 + Math.sin(i * 2.1) * 6, lit: (i * 7) % 10 < 6 }
  })
  return (
    <Scene seed={0.2}>
      {houses.map(({ x, y, lit }, i) => (
        <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
          <path d="M-13 16 V0 L0 -12 L13 0 V16 Z" fill="var(--night-1)" className="line" />
          {lit && <motion.rect x="-4" y="3" width="8" height="8" fill="var(--color-accent)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={once} transition={{ duration: 0.3, delay: i * 0.025 }} />}
        </g>
      ))}
    </Scene>
  )
}

// One main hut in charge, with a path down to each of three smaller ones.
function Domain() {
  return (
    <Scene seed={2.5}>
      <Draw d="M320 180 C320 226 130 196 130 238" className="line dash" />
      <Draw d="M320 180 V238" className="line dash" delay={0.1} />
      <Draw d="M320 180 C320 226 510 196 510 238" className="line dash" delay={0.2} />
      <Hut x={320} y={130} s={1.9} lit />
      <Hut x={130} y={286} />
      <Hut x={320} y={286} />
      <Hut x={510} y={286} />
    </Scene>
  )
}

// Smoke rises behind the ridge, and the lookout sees it.
function Smoke() {
  const plume = (
    <motion.g initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={once} transition={{ duration: 1.6, ease }}>
      <path d="M452 270 C440 232 472 214 462 182 C452 150 424 138 440 104 C452 78 490 84 494 56 C498 34 530 24 552 38 C580 54 566 84 548 98 C526 116 540 138 530 166 C520 196 500 214 506 270 Z" fill="var(--color-ink)" opacity="0.2" />
      <path d="M466 270 C458 236 486 214 478 184 C470 156 452 142 464 116 C474 96 508 98 514 72" className="line" opacity="0.7" />
      <ellipse cx="480" cy="262" rx="64" ry="26" fill="var(--color-accent)" opacity="0.75" />
    </motion.g>
  )
  return (
    <Scene seed={4.3} behind={plume}>
      <Hut x={170} y={196} s={2} lit />
    </Scene>
  )
}

const ILLUSTRATIONS = {
  'prtg-monitoring': [Masts, 'Drawing: one tall radio mast on a night ridge, wired to three smaller masts'],
  'campus-assessment': [Searchlight, 'Drawing: a lookout hut shines a searchlight over a valley and finds five glowing spots'],
  'chat-app': [Signal, 'Drawing: two lookout huts on separate peaks send a locked message between them'],
  'contribution-bot': [Village, 'Drawing: a village of 37 houses at night, some with a lit window'],
  'active-directory': [Domain, 'Drawing: one large lookout hut with paths leading down to three smaller huts'],
  'soc-lab': [Smoke, 'Drawing: a lit lookout hut watches smoke rise behind a distant ridge'],
}

export function Illustration({ id }) {
  const [Art, label] = ILLUSTRATIONS[id] ?? []
  if (!Art) return null
  return (
    <div className="print" role="img" aria-label={label}>
      <Art />
    </div>
  )
}
