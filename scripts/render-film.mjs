// Renders the brand film to public/film/. Needs Chrome, ffmpeg and a running site.
// Run npm run music first if the soundtrack changed.
// Usage: npm run build && npm start, then in another terminal: npm run film
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const SITE = process.env.SITE ?? 'http://localhost:3000'
const CHROME = process.env.CHROME ?? '/usr/bin/google-chrome'
const FPS = 30, WORKERS = Number(process.env.WORKERS ?? 4)
const out = fileURLToPath(new URL('../public/film/', import.meta.url))
mkdirSync(out, { recursive: true })

/** Each worker is its own Chrome, because one Chrome captures one page at a time. */
const open = async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, defaultViewport: { width: 1920, height: 1080 } })
  const page = await browser.newPage()
  await page.goto(SITE + '/film', { waitUntil: 'networkidle0' })
  await page.waitForFunction(() => window.seek)
  await page.evaluate(() => document.fonts.ready)
  return { browser, page }
}
const workers = await Promise.all(Array.from({ length: WORKERS }, open))
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', out + 'calfit-film.m4a', '-map', '0:v', '-map', '1:a', '-c:a', 'copy', '-c:v', 'libx264', '-crf', '18', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out + 'calfit-film.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] })
const total = Math.round((await workers[0].page.evaluate(() => window.seconds)) * FPS)
// Workers take turns: frame i belongs to worker i % WORKERS, and frames are written in order.
const shoot = async ({ page }, i) => {
  await page.evaluate((t) => window.seek(t), i / FPS)
  return page.screenshot({ type: 'jpeg', quality: 95 })
}
for (let i = 0; i < total; i += WORKERS) {
  const frames = await Promise.all(workers.slice(0, total - i).map((w, k) => shoot(w, i + k)))
  for (const frame of frames) if (!ff.stdin.write(frame)) await once(ff.stdin, 'drain')
  if (i % 150 === 0) console.log(`${i} / ${total}`)
}
ff.stdin.end()
await once(ff, 'close')
await Promise.all(workers.map((w) => w.browser.close()))
console.log('Wrote public/film/calfit-film.mp4')
await once(spawn('ffmpeg', ['-y', '-loglevel', 'error', '-sseof', '-0.2', '-i', out + 'calfit-film.mp4', '-frames:v', '1', '-q:v', '3', out + 'poster.jpg'], { stdio: 'inherit' }), 'close')
console.log('Wrote public/film/poster.jpg')
