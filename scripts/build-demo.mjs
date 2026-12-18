// Copies the original demo into public/ and renames the brand to Calfit. The source file is never changed.
// Usage: npm run demo [path/to/source.html]
import { readFileSync, writeFileSync } from 'node:fs'

const src = process.argv[2] ?? new URL('../../ONE-CLUB-for-developer/ONE-CLUB-demo-pastel.html', import.meta.url)
const out = new URL('../public/demo.html', import.meta.url)
const RENAME = [
  [/`WELCOME`,(.{1,40}?),`TO ONE`,(.{1,40}?),`CLUB`/g, '`WELCOME`,$1,`TO`,$2,`CALFIT`'],
  [/(`Join`,.{1,40}?),`the club\.`/g, '$1,`calfit.`'],
  [/Join the Club/g, 'Join Calfit'],
  [/Club Score/g, 'Calfit Score'],
  [/ONE CLUB/g, 'Calfit'],
  [/one club/g, 'calfit'],
  [/oneclub/g, 'calfit'],
]
let html = readFileSync(src, 'utf8')
for (const [from, to] of RENAME) html = html.replace(from, to)
const left = html.match(/one ?club|TO ONE`/gi)
if (left) throw new Error(`Old brand name still present: ${[...new Set(left)].join(', ')}`)
writeFileSync(out, html)
console.log('Wrote public/demo.html')
