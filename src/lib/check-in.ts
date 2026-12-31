/** The visitor's own streak on this site. It lives in their browser only and is never sent anywhere. */
const KEY = 'calfit-site-streak'
const day = (ago = 0) => { const d = new Date(); d.setDate(d.getDate() - ago); return d.toLocaleDateString('en-CA') }

/** Marks today and returns the streak: one more than yesterday's, unchanged if today already counts, otherwise 1. */
export function checkIn(): number {
  try {
    const old = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { d: string; n: number } | null
    const n = old?.d === day() ? old.n : old?.d === day(1) ? old.n + 1 : 1
    localStorage.setItem(KEY, JSON.stringify({ d: day(), n }))
    return n
  } catch { return 1 } // storage can be blocked
}
