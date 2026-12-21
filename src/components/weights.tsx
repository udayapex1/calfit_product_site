'use client'
import { useEffect, useRef, type PointerEvent } from 'react'
import { Shape, type Kind } from './art'

type Spec = [kind: Kind, color: string, size: number, x: number, small: boolean]
// x is the drop position as a fraction of the width; `small` ones also appear on phones
const SPECS: Spec[] = [
  ['ring', 'orange', 190, 0.1, true], ['ball', 'teal', 92, 0.2, true], ['block', 'mauve', 150, 0.3, true], ['ring', 'yellow', 118, 0.4, true],
  ['ring', 'slate', 172, 0.5, true], ['ball', 'pink', 84, 0.15, true], ['block', 'stone', 120, 0.93, false], ['ring', 'violet', 130, 0.97, false],
  ['ball', 'cream', 104, 0.35, false], ['ball', 'yellow', 64, 0.46, true], ['ring', 'orange', 88, 0.95, false], ['ball', 'violet', 72, 0.26, true],
]
interface Body { x: number; y: number; vx: number; vy: number; r: number; a: number; on: boolean }

/**
 * Gym weights that fall into the hero, pile up on its floor and can be thrown with a mouse.
 * Elements marked [data-solid] inside the same section act as walls.
 */
export function Weights() {
  const root = useRef<HTMLDivElement>(null)
  const els = useRef<(HTMLDivElement | null)[]>([])
  const grab = useRef<{ i: number; x: number; y: number } | null>(null)
  const wake = useRef<() => void>(() => {})
  const bodies = useRef<Body[]>([])

  useEffect(() => {
    const box = root.current!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, raf = 0, last = 0, calm = 0, visible = true
    let ready = true // false while the opening logo animation covers the hero
    let walls: { l: number; t: number; r: number; b: number }[] = []

    const measure = () => {
      if (!els.current[0]) return // a last resize can arrive while the page is being left
      const b = box.getBoundingClientRect()
      const before = W
      W = b.width; H = b.height
      walls = [...box.parentElement!.querySelectorAll('[data-solid]')].map((el) => {
        const r = el.getBoundingClientRect()
        return { l: r.left - b.left, t: r.top - b.top, r: r.right - b.left, b: r.bottom - b.top }
      }).filter((w) => w.r > w.l)
      const k = W < 640 ? 0.52 : W < 1100 ? 0.75 : Math.max(0.6, Math.min(1, (H - 520) / 380)) // smaller on short screens, clear of the buttons
      SPECS.forEach(([, , size, fx, small], i) => {
        const on = small || W >= 1100
        const r = (size * k * 0.92) / 2
        const old = bodies.current[i]
        bodies.current[i] = old && before ? { ...old, on, r, x: (old.x * W) / before } : { x: fx * W, y: -120 - i * 130 * k, vx: ((i * 37) % 11 - 5) * 22, vy: 0, r, a: i * 25, on }
        const el = els.current[i]!
        el.style.display = on ? '' : 'none'
        el.style.width = el.style.height = `${size * k}px`
      })
    }

    const step = (dt: number) => {
      const bs = bodies.current.filter((b) => b.on)
      bodies.current.forEach((b, i) => {
        if (!b.on) return
        if (grab.current?.i === i) { b.vx = (grab.current.x - b.x) * 14; b.vy = (grab.current.y - b.y) * 14 } else b.vy += 2600 * dt
        b.x += b.vx * dt; b.y += b.vy * dt; b.a += (b.vx / b.r) * dt * 57
        b.vx *= 1 - 0.5 * dt
      })
      for (let n = 0; n < 5; n++) {
        for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
          const p = bs[i], q = bs[j]
          let dx = q.x - p.x
          const dy = q.y - p.y, min = p.r + q.r
          if (dx * dx + dy * dy >= min * min) continue
          if (!dx && !dy) dx = 0.1
          const d = Math.hypot(dx, dy), nx = dx / d, ny = dy / d
          const mp = p.r * p.r, mq = q.r * q.r, m = mp + mq, push = (min - d) * 0.8
          p.x -= (nx * push * mq) / m; p.y -= (ny * push * mq) / m; q.x += (nx * push * mp) / m; q.y += (ny * push * mp) / m
          const v = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny
          if (v < 0) {
            const J = (-(v < -90 ? 1.28 : 1) * v) / m
            p.vx -= J * mq * nx; p.vy -= J * mq * ny; q.vx += J * mp * nx; q.vy += J * mp * ny
          }
        }
        for (const b of bs) {
          for (const w of walls) {
            const cx = Math.max(w.l, Math.min(b.x, w.r)), cy = Math.max(w.t, Math.min(b.y, w.b))
            const dx = b.x - cx, dy = b.y - cy, d = Math.hypot(dx, dy)
            if (d >= b.r) continue
            if (d === 0) { b.x = b.x - w.l < w.r - b.x ? w.l - b.r : w.r + b.r; b.vx = 0; continue }
            b.x += (dx / d) * (b.r - d); b.y += (dy / d) * (b.r - d)
            const v = (b.vx * dx + b.vy * dy) / d
            if (v < 0) { b.vx -= (1.3 * v * dx) / d; b.vy -= (1.3 * v * dy) / d }
          }
          if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.3 }
          if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.3 }
          if (b.y > H - b.r) { b.y = H - b.r; b.vy = b.vy > 90 ? -b.vy * 0.32 : 0; b.vx *= 0.985 }
        }
      }
    }
    const paint = () => bodies.current.forEach((b, i) => {
      const el = els.current[i]
      if (el && b.on) el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) translate(-50%, -50%)${SPECS[i][0] === 'block' ? ` rotate(${b.a}deg)` : ''}`
    })
    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000)
      last = now
      for (let n = 0; n < 4; n++) step(dt / 4)
      paint()
      calm = !grab.current && bodies.current.every((b) => !b.on || Math.abs(b.vx) + Math.abs(b.vy) < 14) ? calm + 1 : 0
      raf = calm < 50 && visible ? requestAnimationFrame(tick) : 0
    }
    wake.current = () => {
      if (!ready) return
      calm = 0
      if (still) { for (let n = 0; n < 1600; n++) step(1 / 240); paint(); return }
      if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(tick) }
    }
    const intro = document.querySelector('.splash')?.getAnimations()[0]
    if (intro) { ready = false; const go = () => { ready = true; wake.current() }; intro.finished.then(go, go) }
    const sized = new ResizeObserver(() => { measure(); wake.current() })
    sized.observe(box)
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake.current() })
    seen.observe(box)
    const move = (e: globalThis.PointerEvent) => {
      if (!grab.current) {
        // a passing mouse shoves whatever it brushes against
        if (e.pointerType !== 'mouse' || !visible || !ready || still || Math.abs(e.movementX) + Math.abs(e.movementY) < 3) return
        const b = box.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top
        let hit = false
        for (const w of bodies.current) {
          const d = Math.hypot(w.x - x, w.y - y)
          if (!w.on || d > w.r + 46) continue
          w.vx = Math.max(-1100, Math.min(1100, w.vx + e.movementX * 14)); w.vy = Math.max(-1100, Math.min(1100, w.vy + e.movementY * 10 - 40)); hit = true
        }
        if (hit) wake.current()
        return
      }
      const b = box.getBoundingClientRect()
      grab.current.x = e.clientX - b.left; grab.current.y = e.clientY - b.top
    }
    const drop = () => { grab.current = null }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', drop); window.addEventListener('pointercancel', drop)
    return () => {
      wake.current = () => {}; cancelAnimationFrame(raf); sized.disconnect(); seen.disconnect()
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', drop); window.removeEventListener('pointercancel', drop)
    }
  }, [])

  const down = (i: number) => (e: PointerEvent) => {
    const b = bodies.current[i]
    if (e.pointerType === 'mouse') { e.preventDefault(); grab.current = { i, x: b.x, y: b.y } }
    else { b.vy = -900; b.vx = (i % 2 ? 1 : -1) * 160 } // touch: a nudge, so the page still scrolls
    wake.current()
  }
  return (
    <div ref={root} data-cursor="Throw" aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {SPECS.map(([kind, color, size], i) => (
        <div key={i} ref={(el) => { els.current[i] = el }} onPointerDown={down(i)} className="pointer-events-auto absolute left-0 top-0 cursor-grab rounded-full will-change-transform active:cursor-grabbing [&>svg]:size-full" style={{ width: size, height: size, transform: 'translate(0, -400px)' }}>
          <Shape kind={kind} color={color} size={size} />
        </div>
      ))}
    </div>
  )
}
