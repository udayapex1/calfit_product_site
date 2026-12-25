'use client'
import type Lenis from 'lenis'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { InlineScript } from './inline-script'
import { Loader } from './logo'

// Decided before first paint: full motion unless the visitor, or a weak device, asks for less. The film stage is always bare.
const DECIDE = `(function(){var n=navigator,c=n.connection||{};if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!c.saveData&&(n.hardwareConcurrency||4)>2&&location.pathname!=='/film')document.documentElement.dataset.fx='on'})()`
export const FxGate = () => <InlineScript html={DECIDE} />

const TINT: Record<string, string> = { '/': '#b7a0fb', '/gyms': '#d9ccfd', '/features': '#d9ccfd', '/design': '#b7a0fb', '/privacy': '#d9ccfd', '/terms': '#f0ebf8' }
const on = () => document.documentElement.dataset.fx === 'on'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Smooth scrolling, scroll choreography, page curtain and pointer effects for the whole site. */
export function Fx() {
  const path = usePathname()
  const router = useRouter()
  const lenis = useRef<Lenis | null>(null)
  const curtain = useRef<HTMLDivElement>(null)
  const closed = useRef(false)

  // smooth scrolling lives as long as the site is open
  useEffect(() => {
    if (!on()) return
    let stop = () => {}, gone = false
    // touch screens already scroll smoothly
    if (matchMedia('(pointer: fine)').matches) import('@/lib/fx-engine').then((m) => { if (gone) return; const s = m.startSmooth(); lenis.current = s.lenis; stop = s.stop })
    // once the opening logo has lifted, later pages must not wait for it
    const intro = document.querySelector('.splash')?.getAnimations()[0]
    const over = () => { setTimeout(() => { document.documentElement.dataset.intro = 'done' }, 1500) }
    if (intro) intro.finished.then(over, over)
    return () => { gone = true; stop(); lenis.current = null }
  }, [])

  // the header steps aside on the way down
  useEffect(() => {
    if (!on()) return
    let last = scrollY
    const scroll = () => {
      const d = scrollY - last
      if (Math.abs(d) < 8) return
      document.documentElement.dataset.nav = d > 0 && scrollY > 500 ? 'down' : 'up'
      last = scrollY
    }
    addEventListener('scroll', scroll, { passive: true })
    return () => removeEventListener('scroll', scroll)
  }, [])

  // choreography is rebuilt for every page
  useEffect(() => {
    if (!on()) return
    let undo = () => {}, gone = false
    const covered = closed.current
    import('@/lib/fx-engine').then(async (m) => {
      await document.fonts.ready
      const main = document.getElementById('main')
      if (gone || !main) return
      undo = m.choreograph(main, covered)
    }).finally(() => { if (covered && !gone) open() })
    return () => { gone = true; undo() }
  }, [path])

  const open = async () => {
    closed.current = false
    const el = curtain.current
    lenis.current?.start()
    if (!el) return
    await el.animate([{ transform: 'translateY(0)', borderRadius: '0' }, { transform: 'translateY(-101%)', borderRadius: '0 0 50% 50% / 0 0 18vh 18vh' }], { duration: 650, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).finished.catch(() => {})
    if (!closed.current) el.style.visibility = 'hidden'
  }

  // links: a curtain between pages, a glide within one
  useEffect(() => {
    if (!on()) return
    const click = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element).closest?.('a')
      if (!a || a.target || a.hasAttribute('download')) return
      const to = new URL(a.href, location.href)
      if (to.origin !== location.origin || /\.\w+$/.test(to.pathname) || to.pathname === '/film') return
      if (to.pathname === location.pathname) {
        const goal = to.hash.length > 1 && to.hash !== '#main' ? document.getElementById(decodeURIComponent(to.hash.slice(1))) : null
        if (!goal || !lenis.current) return
        e.preventDefault()
        history.pushState(history.state, '', to.hash)
        lenis.current.scrollTo(goal, { duration: 1.3 })
        goal.setAttribute('tabindex', '-1'); goal.focus({ preventScroll: true }) // keyboard users continue from here
        return
      }
      const el = curtain.current
      if (!el || closed.current) { if (closed.current) e.preventDefault(); return }
      e.preventDefault()
      closed.current = true
      lenis.current?.stop()
      el.style.visibility = 'visible'; el.style.background = TINT[to.pathname] ?? '#f0ebf8'
      const rise = el.animate([{ transform: 'translateY(101%)', borderRadius: '50% 50% 0 0 / 18vh 18vh 0 0' }, { transform: 'translateY(0)', borderRadius: '0' }], { duration: 480, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' })
      router.prefetch(to.pathname)
      await Promise.race([rise.finished, wait(700)]).catch(() => {})
      router.push(to.pathname + to.search + to.hash)
      setTimeout(() => { if (closed.current) open() }, 8000) // never leave anyone behind the curtain
    }
    document.addEventListener('click', click, true)
    return () => document.removeEventListener('click', click, true)
  }, [router])

  return (
    <>
      <div ref={curtain} aria-hidden="true" className="invisible fixed inset-0 z-[90] grid place-items-center"><Loader size={120} label="" /></div>
      <Pointer />
    </>
  )
}

/** Magnetic buttons, tilting cards and the dot that follows the mouse. One listener for the whole page, mouse only. */
function Pointer() {
  const dot = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!on() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = dot.current!
    let raf = 0, x = 0, y = 0, cx = -100, cy = -100, target: Element | null = null, moved = false
    let pulled: HTMLElement | null = null, tilted: HTMLElement | null = null

    const letGo = () => { if (pulled) pulled.style.translate = ''; pulled = null }
    const flat = () => { const t = tilted; tilted = null; if (!t) return; t.style.transform = ''; setTimeout(() => { if (t !== tilted) t.classList.remove('tilting') }, 450) }
    const read = () => {
      const mag = target?.closest<HTMLElement>('.btn, [data-magnet]') ?? null
      if (mag !== pulled) letGo()
      if (mag) {
        const r = mag.getBoundingClientRect(), [ox = 0, oy = 0] = (mag.style.translate || '0 0').split(' ').map(parseFloat)
        const dx = x - (r.left + r.width / 2 - ox), dy = y - (r.top + r.height / 2 - oy)
        pulled = mag
        mag.style.translate = `${(dx * 0.22).toFixed(1)}px ${(dy * 0.32).toFixed(1)}px`
        mag.style.setProperty('--mx', `${x - r.left}px`); mag.style.setProperty('--my', `${y - r.top}px`)
      }
      const card = target?.closest<HTMLElement>('[data-tilt]') ?? null
      if (card !== tilted) flat()
      if (card) {
        const r = card.getBoundingClientRect(), k = +(card.dataset.tilt || 6)
        const nx = (x - r.left) / r.width, ny = (y - r.top) / r.height
        tilted = card
        card.classList.add('tilting')
        card.style.transform = `perspective(1100px) rotateX(${((0.5 - ny) * k).toFixed(2)}deg) rotateY(${((nx - 0.5) * k).toFixed(2)}deg)`
        card.style.setProperty('--mx', `${nx * 100}%`); card.style.setProperty('--my', `${ny * 100}%`)
      }
      const says = target?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? ''
      if (says) label.current!.textContent = says
      el.dataset.state = says ? 'label' : target?.closest('a, button, summary, input') ? 'over' : 'free'
    }
    const tick = () => {
      if (moved) { read(); moved = false }
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.2 ? requestAnimationFrame(tick) : 0
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (cx < 0) { cx = e.clientX; cy = e.clientY }
      x = e.clientX; y = e.clientY; target = e.target as Element; moved = true
      raf ||= requestAnimationFrame(tick)
    }
    const leave = () => { letGo(); flat(); el.dataset.state = 'gone' }
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(raf); letGo(); flat(); removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave) }
  }, [])
  return <div ref={dot} aria-hidden="true" data-state="gone" className="cursor-dot"><span ref={label} /></div>
}
