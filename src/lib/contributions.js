// Reads your GitHub contribution squares from the "snake" drawing that your profile repo
// publishes every day (a GitHub Action makes it). In that SVG each square is a <rect> on a
// 16px grid, and a CSS rule like `.c.c4{fill:var(--c3)...` gives square c4 its level (1 to 4).
// Returns the active squares: { week, day, level }, oldest week first.
export function parseSnake(svg) {
  const levels = {}
  for (const [, id, level] of svg.matchAll(/\.c\.(c\w+)\{fill:var\(--c([1-4])\)/g)) levels[id] = Number(level)

  const cells = []
  let weeks = 0
  for (const [, id, x, y] of svg.matchAll(/<rect class="c(?: (c\w+))?" x="(\d+)" y="(\d+)"/g)) {
    const week = Math.floor(x / 16)
    weeks = Math.max(weeks, week + 1)
    if (levels[id]) cells.push({ week, day: Math.floor(y / 16), level: levels[id] })
  }
  if (!weeks) throw new Error('No contribution squares found')
  return { weeks, cells }
}

export async function fetchContributions(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`)
  return parseSnake(await res.text())
}
