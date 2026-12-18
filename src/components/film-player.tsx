'use client'
import { Maximize2, Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Film, FILM_SECONDS, FILM_SUMMARY } from './film'

const fmt = (t: number) => `0:${String(Math.floor(t)).padStart(2, '0')}`

export function FilmPlayer() {
  const stage = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  const [t, setT] = useState(FILM_SECONDS) // last frame is the poster
  const [playing, setPlaying] = useState(false)
  const held = useRef(false) // true once the viewer pauses, so scrolling never restarts it
  const started = useRef(false)

  const play = useCallback(() => { setT((x) => (x >= FILM_SECONDS ? 0 : x)); setPlaying(true) }, [])
  useEffect(() => {
    const el = stage.current!
    const size = new ResizeObserver(([e]) => setScale(e.contentRect.width / 1920))
    size.observe(el)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) setPlaying(false)
      else if (!still && !held.current && !started.current) { started.current = true; play() }
    }, { threshold: 0.45 })
    seen.observe(el)
    return () => { size.disconnect(); seen.disconnect() }
  }, [play])
  useEffect(() => {
    if (!playing) return
    let raf = 0, last = performance.now()
    const tick = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      setT((x) => Math.min(FILM_SECONDS, x + dt))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])
  useEffect(() => { if (t >= FILM_SECONDS) setPlaying(false) }, [t])

  const toggle = () => { held.current = playing; if (playing) setPlaying(false); else play() }
  return (
    <div>
      <div ref={stage} role="img" aria-label={FILM_SUMMARY} className="relative aspect-video w-full overflow-hidden rounded-[clamp(24px,4vw,56px)] bg-ink">
        <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${scale})` }}>{scale > 0 && <Film t={t} />}</div>
      </div>
      <div className="mt-4 flex items-center gap-4">
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause film' : 'Play film'} className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-white transition active:scale-95">{playing ? <Pause fill="currentColor" size={22} /> : <Play fill="currentColor" size={22} />}</button>
        <input type="range" min={0} max={FILM_SECONDS} step={0.05} value={t} aria-label="Film position" aria-valuetext={`${fmt(t)} of ${fmt(FILM_SECONDS)}`} onChange={(e) => { held.current = true; setPlaying(false); setT(+e.target.value) }} className="slider" style={{ '--v': `${(t / FILM_SECONDS) * 100}%` } as CSSProperties} />
        <span className="w-24 shrink-0 text-right font-bold tabular-nums">{fmt(t)} / {fmt(FILM_SECONDS)}</span>
        <button type="button" aria-label="Full screen" onClick={() => stage.current?.requestFullscreen?.()} className="grid size-12 shrink-0 place-items-center rounded-full bg-white max-sm:hidden"><Maximize2 size={18} /></button>
      </div>
    </div>
  )
}
