'use client'
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Mark } from './logo'
import { Film, FILM_SECONDS, FILM_SUMMARY } from './film'

const fmt = (t: number) => `0:${String(Math.floor(t)).padStart(2, '0')}`

/** Loops the film. Music is off until asked for, because browsers block sound on autoplay. */
export function FilmPlayer() {
  const stage = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  const [t, setT] = useState(FILM_SECONDS) // last frame is the poster
  const [playing, setPlaying] = useState(false)
  const [sound, setSound] = useState<'off' | 'loading' | 'on' | 'failed'>('off')
  const held = useRef(false) // true once the viewer pauses, so scrolling never restarts it
  const time = useRef(FILM_SECONDS)
  const ctx = useRef<AudioContext | null>(null)
  const track = useRef<AudioBuffer | null>(null)

  const seek = useCallback((x: number) => { time.current = x; setT(x) }, [])
  const play = useCallback(() => { if (time.current >= FILM_SECONDS) seek(0); setPlaying(true) }, [seek])

  useEffect(() => {
    const el = stage.current!
    const size = new ResizeObserver(([e]) => setScale(e.contentRect.width / 1920))
    size.observe(el)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let inView = false
    const sync = () => {
      if (!inView || document.hidden) setPlaying(false)
      else if (!still && !held.current) play()
    }
    const seen = new IntersectionObserver(([e]) => { inView = e.intersectionRatio >= 0.45; sync() }, { threshold: [0, 0.45] })
    seen.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => { size.disconnect(); seen.disconnect(); document.removeEventListener('visibilitychange', sync); ctx.current?.close(); ctx.current = null }
  }, [play])

  useEffect(() => {
    if (!playing) return
    let raf = 0, last = performance.now()
    const tick = (now: number) => {
      seek((time.current + Math.max(0, now - last) / 1000) % FILM_SECONDS)
      last = now
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, seek])

  // the track is exactly as long as the film, so both loop together from the same offset
  useEffect(() => {
    const ac = ctx.current
    if (!playing || sound !== 'on' || !ac || !track.current) return
    const src = ac.createBufferSource(), gain = ac.createGain()
    src.buffer = track.current; src.loop = true; src.loopEnd = FILM_SECONDS
    gain.gain.setValueAtTime(0, ac.currentTime); gain.gain.linearRampToValueAtTime(0.8, ac.currentTime + 0.08)
    src.connect(gain).connect(ac.destination)
    src.start(0, time.current % FILM_SECONDS)
    return () => { if (ac.state !== 'closed') { gain.gain.setTargetAtTime(0, ac.currentTime, 0.03); src.stop(ac.currentTime + 0.2) } }
  }, [playing, sound])

  const toggle = () => { held.current = playing; if (playing) setPlaying(false); else play() }
  const toggleSound = async () => {
    if (sound === 'on') return setSound('off')
    const ac = (ctx.current ??= new AudioContext())
    ac.resume()
    if (!track.current) {
      setSound('loading')
      try {
        const res = await fetch('/film/calfit-film.m4a')
        if (!res.ok) throw new Error(String(res.status))
        track.current = await ac.decodeAudioData(await res.arrayBuffer())
      } catch { return setSound('failed') }
    }
    setSound('on')
    if (!playing) { held.current = false; play() }
  }
  return (
    <div>
      <div ref={stage} role="img" aria-label={FILM_SUMMARY} className="relative aspect-video w-full overflow-hidden rounded-[clamp(24px,4vw,56px)] bg-ink">
        <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${scale})` }}>{scale > 0 && <Film t={t} />}</div>
      </div>
      <div className="mt-4 flex items-center gap-3 sm:gap-4">
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause film' : 'Play film'} className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-white transition active:scale-95">{playing ? <Pause fill="currentColor" size={22} /> : <Play fill="currentColor" size={22} />}</button>
        <button type="button" onClick={toggleSound} disabled={sound === 'loading'} className={`flex min-h-14 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 font-bold transition active:scale-95 ${sound === 'on' ? 'bg-white' : 'bg-lemon'}`}>{sound === 'loading' ? <Mark size={24} dot="#ffffff" className="logo-loop" /> : sound === 'on' ? <Volume2 size={20} /> : <VolumeX size={20} />}{{ off: 'Play music', loading: 'Loading…', on: 'Mute', failed: 'Try music again' }[sound]}</button>
        <input type="range" min={0} max={FILM_SECONDS} step={0.05} value={t} aria-label="Film position" aria-valuetext={`${fmt(t)} of ${fmt(FILM_SECONDS)}`} onChange={(e) => { held.current = true; setPlaying(false); seek(+e.target.value) }} className="slider min-w-0" style={{ '--v': `${(t / FILM_SECONDS) * 100}%` } as CSSProperties} />
        <span className="w-24 shrink-0 text-right font-bold tabular-nums max-sm:hidden">{fmt(t)} / {fmt(FILM_SECONDS)}</span>
        <button type="button" aria-label="Full screen" onClick={() => stage.current?.requestFullscreen?.()} className="grid size-12 shrink-0 place-items-center rounded-full bg-white max-sm:hidden"><Maximize2 size={18} /></button>
      </div>
    </div>
  )
}
