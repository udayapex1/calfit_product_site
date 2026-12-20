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

// The file is about 1 MB with its script in <head>, so nothing would show until all of it arrived.
// Open <body> first with the looping logo (same motion as globals.css); React replaces it on start.
const LOADER = `<style>
#boot{position:fixed;inset:0;display:grid;place-items:center;background:#e4dcfb}
#boot g{transform-origin:50px 52px;animation:boot-spin 1.5s cubic-bezier(.6,.1,.3,.95) infinite}
#boot path{stroke-dasharray:1 2;animation:boot-line 1.5s ease-in-out infinite}
@keyframes boot-spin{to{transform:rotate(360deg)}}
@keyframes boot-line{50%{stroke-dashoffset:-.72}}
@media (prefers-reduced-motion:reduce){#boot *{animation:none!important}}
</style>
  </head>
  <body>
    <div id="root"><div id="boot" role="status" aria-label="Loading Calfit demo"><svg width="120" height="120" viewBox="0 0 100 100" overflow="visible" aria-hidden="true"><g><path pathLength="1" d="M78.3 46.5A32 32 0 1 1 53.5 21.2" transform="rotate(4 50 52)" fill="none" stroke="#12121a" stroke-width="17" stroke-linecap="round"/><circle cx="76" cy="24" r="13" fill="#fff"/></g></svg></div></div>
    `
const SCRIPT = '<script type="module"', TAIL = /<\/head>\s*<body>\s*<div id="root"><\/div>\s*<\/body>/
if (!html.includes(SCRIPT) || !TAIL.test(html)) throw new Error('Demo page layout changed: update the loader step')
html = html.replace(TAIL, () => '</body>').replace(SCRIPT, () => LOADER + SCRIPT)
writeFileSync(out, html)
console.log('Wrote public/demo.html')
