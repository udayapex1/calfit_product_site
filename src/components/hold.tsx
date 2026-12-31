'use client'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { checkIn } from '@/lib/check-in'
import { ringGl } from '@/lib/ring-gl'
import { demo } from '@/lib/site'
import { Mark } from './logo'
import { btn, LinkBtn } from './ui'

const HOLD = 1.1 // seconds

/** The opening: the app's own gesture. Hold the ring, the gap closes with you in it, and you are checked in. */
export function Hold() {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const held = useRef(false)
  const done = useRef(false)
  const wake = useRef(() => {})
  const [day, setDay] = useState(0) // 0 until checked in
  const [solid, setSolid] = useState(false) // true once WebGL has drawn; before that the flat mark shows
  const [short, setShort] = useState(false) // let go too early

  const finish = useCallback(() => {
    if (done.current) return
    done.current = true; held.current = false
    setDay(checkIn()); setShort(false)
    navigator.vibrate?.(30)
  }, [])

  useEffect(() => {
    const el = canvas.current!, box = root.current!
    const draw = ringGl(el)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, last = 0, t = 0, charge = 0, inside = 0, spin = 0, seen = true
    let mx = 0, my = 0, rx = 0, ry = 0
    const frame = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)) // a frame can be stamped before it was asked for
      last = now; t += dt
      if (still) charge = inside = done.current ? 1 : 0
      else {
        charge = done.current ? 1 : Math.max(0, Math.min(1, charge + (held.current ? dt / HOLD : -dt * 2.4)))
        if (charge === 1) finish()
        const ease = 1 - Math.exp(-dt * 5)
        inside += ((done.current ? 1 : 0) - inside) * ease
        spin += ((done.current ? Math.PI * 2 : 0) - spin) * (1 - Math.exp(-dt * 2.6))
        rx += (my * 0.4 - rx) * ease; ry += (mx * 0.55 - ry) * ease
      }
      box.style.setProperty('--charge', charge.toFixed(3))
      const shake = held.current ? charge * 0.03 : 0
      draw?.({
        rot: still ? [0.16, -0.3, 0] : [0.14 + rx + Math.sin(t * 0.7) * 0.07, -0.22 + ry + Math.sin(t * 0.5) * 0.14 + spin, charge * -0.25 * (1 - inside) + Math.sin(t * 60) * shake],
        charge, inside, bob: still ? 0 : Math.sin(t * 1.8),
      })
      raf = !still && seen && !document.hidden ? requestAnimationFrame(frame) : 0
    }
    wake.current = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }
    if (draw) setSolid(true)
    wake.current()
    const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') { mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1 } }
    const drop = () => { if (held.current && !done.current) setShort(true); held.current = false }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake.current() })
    io.observe(box)
    const show = () => wake.current()
    const size = new ResizeObserver(show); size.observe(el)
    addEventListener('pointermove', move, { passive: true }); addEventListener('pointerup', drop); addEventListener('pointercancel', drop); addEventListener('blur', drop)
    document.addEventListener('visibilitychange', show)
    return () => {
      wake.current = () => {}; cancelAnimationFrame(raf); io.disconnect(); size.disconnect()
      removeEventListener('pointermove', move); removeEventListener('pointerup', drop); removeEventListener('pointercancel', drop); removeEventListener('blur', drop)
      document.removeEventListener('visibilitychange', show)
    }
  }, [finish])

  const press = () => {
    if (done.current) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) finish(); else { held.current = true; setShort(false) }
    wake.current()
  }
  const again = () => { done.current = false; setDay(0); wake.current() }
  const inn = day > 0

  return (
    <section ref={root} data-in={inn || undefined} className="hold relative isolate flex min-h-[max(100svh,640px)] flex-col justify-end overflow-hidden bg-lav lg:justify-center">
      <div aria-hidden="true" className="hold-night absolute inset-0 -z-20 bg-ink" />
      <div className="hold-ring absolute">
        <span aria-hidden="true" className={`absolute inset-[13%] grid place-items-center ${solid ? 'invisible' : ''}`}><Mark size="100%" color={inn ? '#b7a0fb' : '#1b1826'} dot="#fff" /></span>
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
        <button
          type="button" disabled={inn} aria-label="Hold to check in"
          onPointerDown={(e) => { if (e.button === 0) press() }}
          onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) press() } }}
          onKeyUp={() => { if (held.current) setShort(true); held.current = false }}
          onClick={(e) => { if (e.detail === 0 && !held.current) finish() }} // a screen reader activates, it cannot hold
          onContextMenu={(e) => e.preventDefault()}
          className="hold-btn absolute inset-[17%] grid select-none place-items-center rounded-full"
        >
          <span className="hold-label">{inn ? '' : short ? <>Keep<br />holding</> : <>Hold to<br />check in</>}</span>
        </button>
      </div>
      <div className={`wrap pointer-events-none relative pb-32 transition-colors duration-500 lg:pb-16 ${inn ? 'on-ink text-white' : ''}`}>
        <div key={String(inn)} className="pointer-events-auto w-fit lg:max-w-[52%]" role={inn ? 'status' : undefined}>
          <h1 className="display text-[clamp(3.1rem,min(8.3vw,16svh),9rem)] leading-[.9]">
            {(inn ? ['You’re in.', `Day ${day}.`] : ['The circle', 'has a gap.', 'It’s you.']).map((l, i) => <span key={l} className="block overflow-hidden pb-[.24em] -mb-[.24em]"><span className="hold-line block" style={{ '--n': i } as React.CSSProperties}>{l}</span></span>)}
          </h1>
          <p className="mt-5 max-w-[38ch] text-lg leading-snug lg:mt-7 lg:text-2xl">{inn
            ? `Come back tomorrow and this says day ${day + 1}. In the app it works the same way, except your friends are counting too.`
            : 'Calfit is the app for your gym. Check in at the front desk, keep a streak with your friends and see where you rank.'}</p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <LinkBtn variant={inn ? 'lav' : 'ink'} href={demo()}>Try the app<ArrowRight size={19} /></LinkBtn>
            {inn ? <button type="button" onClick={again} className={btn('light')}><RotateCcw size={18} />Do it again</button> : <LinkBtn variant="light" href="#evening" className="max-lg:hidden">See an evening</LinkBtn>}
          </div>
        </div>
      </div>
    </section>
  )
}
