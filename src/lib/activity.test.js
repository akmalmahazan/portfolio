import { test } from 'node:test'
import assert from 'node:assert/strict'
import { axisTop, summarise } from './activity.js'

// 120 days ending 14 Dec 2026, zero except the days given.
function year(active, end = '2026-12-14', length = 120) {
  return Array.from({ length }, (_, i) => {
    const date = new Date(Date.parse(end) - (length - 1 - i) * 86_400_000).toISOString().slice(0, 10)
    return { date, count: active[date] ?? 0, level: 0 }
  })
}

test('counts only the last 90 days in the recent figures', () => {
  const s = summarise(year({ '2026-09-15': 50, '2026-09-16': 2, '2026-12-03': 20 }))
  assert.equal(s.recent.length, 90)
  assert.equal(s.total, 22)
  assert.equal(s.activeDays, 2)
  assert.equal(s.best.date, '2026-12-03')
  assert.equal(s.yearTotal, 72)
})

test('a streak survives a day that is not over yet, but not a missed day', () => {
  const run = { '2026-12-11': 1, '2026-12-12': 1, '2026-12-13': 1 }
  assert.equal(summarise(year(run)).streak, 3)
  assert.equal(summarise(year({ ...run, '2026-12-14': 1 })).streak, 4)
  assert.equal(summarise(year({ '2026-12-11': 1, '2026-12-12': 1 })).streak, 0)
})

test('finds the longest streak anywhere in the year', () => {
  assert.equal(summarise(year({ '2026-11-04': 5, '2026-11-05': 3, '2026-11-06': 4, '2026-12-03': 9 })).longest, 3)
})

test('an empty year has no best day', () => {
  const s = summarise(year({}))
  assert.deepEqual([s.total, s.best, s.streak, s.longest], [0, null, 0, 0])
})

test('the axis ends on a round number at or above the best day', () => {
  assert.deepEqual([0, 3, 20, 21, 130].map((n) => axisTop(n)), [
    { top: 4, step: 1 }, { top: 3, step: 1 }, { top: 20, step: 5 }, { top: 30, step: 10 }, { top: 150, step: 50 },
  ])
})
