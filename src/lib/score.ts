import { GYMS, MEMBERS } from './data'

// Same formula as the app. Weights add up to 100.
export const METRICS = [
  { label: 'Consistency', weight: 25, note: 'Planned sessions you completed' },
  { label: 'Strength progress', weight: 20, note: 'Gain in estimated 1RM against your own past' },
  { label: 'Total volume', weight: 10, note: 'Weight moved, adjusted for bodyweight' },
  { label: 'Weekly activity', weight: 15, note: 'Active minutes, capped to discourage overtraining' },
  { label: 'Community', weight: 10, note: 'Comments, cheers and check-ins' },
  { label: 'Personal improvement', weight: 20, note: 'Progress compared with your last period' },
] as const

export const scoreOf = (v: readonly number[]) => Math.round(METRICS.reduce((a, m, i) => a + (v[i] * m.weight) / 100, 0) * 10) / 10

export const rivals = MEMBERS.filter((m) => m.gym === GYMS[0] && m.id !== 'alex').map((m) => ({ id: m.id, name: m.name, score: scoreOf(m.week) }))
export const num = (n: number) => Math.round(n).toLocaleString('en-US')
