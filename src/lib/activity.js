// Turns a year of { date, count } days (oldest first) into the figures on the activity panel.
export function summarise(days) {
  const recent = days.slice(-90)
  let run = 0
  let longest = 0
  let beforeToday = 0
  days.forEach((d, i) => {
    run = d.count ? run + 1 : 0
    longest = Math.max(longest, run)
    if (i === days.length - 2) beforeToday = run
  })
  const best = recent.reduce((a, d) => (d.count > (a?.count ?? 0) ? d : a), null)
  return {
    recent,
    best,
    longest,
    // Today isn't over, so a quiet today doesn't end the streak yet.
    streak: run || beforeToday,
    total: recent.reduce((n, d) => n + d.count, 0),
    activeDays: recent.filter((d) => d.count).length,
    yearTotal: days.reduce((n, d) => n + d.count, 0),
  }
}

// A round step (1, 2, 5, 10, 20, 50...) that gives the axis at most four lines above zero.
export function axisTop(max) {
  if (!max) return { top: 4, step: 1 }
  let step = 1
  for (let i = 0; max / step > 4; i++) step = [1, 2, 5][(i + 1) % 3] * 10 ** Math.floor((i + 1) / 3)
  return { top: Math.ceil(max / step) * step, step }
}

// A smooth line through the points. The control points sit level with each point,
// so the curve never dips below zero or rises above the real count.
export function smoothPath(points) {
  return points.reduce((d, [x, y], i) => {
    if (!i) return `M${x},${y}`
    const [px, py] = points[i - 1]
    const mid = (px + x) / 2
    return `${d}C${mid},${py} ${mid},${y} ${x},${y}`
  }, '')
}

// Dates are plain days, so read and print them in UTC: otherwise they can shift by one.
export const showDate = (date, options = { day: 'numeric', month: 'short' }) =>
  new Date(date).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' })
