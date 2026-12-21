'use client'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { stores } from '@/lib/site'
import { AppBody, Phone, PhoneFrame, type ScreenName } from './phone'

// Single-colour store glyphs from Simple Icons (CC0). The marks belong to their owners.
const GLYPHS: Record<string, string> = {
  google: 'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z',
  indus: 'M10.206 9.941h2.949v4.692c-.402.201-.938.268-1.34.268-1.072 0-1.609-.536-1.609-1.743V9.941zm13.47 4.816c-1.523 6.449-7.985 10.442-14.433 8.919C2.794 22.154-1.199 15.691.324 9.243 1.847 2.794 8.309-1.199 14.757.324c6.449 1.523 10.442 7.985 8.919 14.433zm-6.231-5.888a.887.887 0 0 0-.871-.871h-1.609l-3.686-4.222c-.335-.402-.871-.536-1.407-.402l-1.274.401c-.201.067-.268.335-.134.469l4.021 3.82H6.386c-.201 0-.335.134-.335.335v.67c0 .469.402.871.871.871h.938v3.217c0 2.413 1.273 3.82 3.418 3.82.67 0 1.206-.067 1.877-.335v2.145c0 .603.469 1.072 1.072 1.072h.938a.432.432 0 0 0 .402-.402V9.874h1.542c.201 0 .335-.134.335-.335v-.67z',
  apple: 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701',
}

// One install: the ring loads, a dot jumps from the store card and completes it, the app opens, then closes.
const PHASES = { load: ['fly', 1250], fly: ['open', 780], open: ['close', 3300], close: ['load', 750] } as const
type Phase = keyof typeof PHASES
const SCREEN: ScreenName[] = ['dashboard', 'feed', 'board']
const ICON = { x: 131, y: 236 } // centre of the app icon on the 262 x 562 screen
const RING = 'M78.3 46.5A32 32 0 1 1 53.5 21.2'
const LAND = { type: 'spring', stiffness: 150, damping: 13 } as const

function Store({ id, name, by, url, active }: { id: string; name: string; by: string; url: string; active: boolean }) {
  const inner = <>
    <motion.svg data-glyph={id} viewBox="0 0 24 24" aria-hidden="true" className="size-9 shrink-0 fill-current" animate={active ? { scale: [1, 0.75, 1.3, 1], rotate: [0, 0, -12, 0] } : { scale: 1, rotate: 0 }} transition={{ duration: 0.65, delay: active ? 0.85 : 0 }}><path d={GLYPHS[id]} /></motion.svg>
    <span className="min-w-0 flex-1 leading-tight"><span className="block text-sm font-bold opacity-80">{url ? 'Get it on' : 'Coming soon'}</span><span className="block text-2xl font-extrabold tracking-tight">{name}</span>{by && <span className="block text-sm font-bold opacity-80">{by}</span>}</span>
  </>
  const cls = `flex h-full min-h-24 items-center gap-4 rounded-[28px] px-6 py-4 transition duration-300 ${active ? '-translate-y-1.5 shadow-[0_0_0_4px_#12121a,0_18px_30px_rgba(18,18,26,.18)]' : ''}`
  return url
    ? <a href={url} target="_blank" rel="noopener noreferrer" className={`${cls} bg-ink text-white hover:-translate-y-1.5 active:scale-[.98]`}>{inner}<ArrowUpRight size={22} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>
    : <div className={`${cls} bg-white`}>{inner}</div>
}

/** Phone home screen with the Calfit icon. The logo ring doubles as the download progress. */
function Installer({ phase, screen }: { phase: Phase; screen: ScreenName }) {
  const whole = phase === 'open' || phase === 'close'
  return (
    <PhoneFrame label="Calfit installing and opening on a phone">
      <div className="absolute inset-0 bg-page">
        <div className="absolute inset-x-6 top-16 grid grid-cols-4 gap-3">{['bg-sky', 'bg-white', 'bg-rose', 'bg-mint'].map((c) => <span key={c} className={`aspect-square rounded-2xl ${c}`} />)}</div>
        <motion.div className="absolute size-32 rounded-[34px] bg-lav shadow-[0_14px_26px_rgba(18,18,26,.2)]" style={{ left: ICON.x - 64, top: ICON.y - 64 }} animate={phase === 'open' ? { scale: [1, 1.18, 0.93, 1] } : { scale: 1 }} transition={{ duration: 0.4 }}>
          <svg viewBox="0 0 100 100" className="size-full p-3">
            <path d={RING} transform="rotate(4 50 52)" fill="none" stroke="#12121a" strokeOpacity=".16" strokeWidth="17" strokeLinecap="round" />
            <motion.path d={RING} transform="rotate(4 50 52)" fill="none" stroke="#12121a" strokeWidth="17" strokeLinecap="round" initial={false} animate={phase === 'load' ? { pathLength: [0.02, 0.35, 0.5, 1], pathSpacing: 2 } : { pathLength: 1, pathSpacing: 2 }} transition={{ duration: phase === 'load' ? 1.2 : 0, times: [0, 0.35, 0.6, 1] }} />
            <circle data-dot cx="76" cy="24" r="13" fill="#fff" opacity={whole ? 1 : 0} />
          </svg>
        </motion.div>
        <p className="absolute inset-x-0 text-center text-lg font-extrabold" style={{ top: ICON.y + 76 }}>calfit</p>
        <div className="absolute inset-x-4 bottom-4 grid grid-cols-4 gap-3 rounded-[28px] bg-white/60 p-3">{['bg-sun', 'bg-ink', 'bg-lemon', 'bg-sky'].map((c) => <span key={c} className={`aspect-square rounded-2xl ${c}`} />)}</div>
      </div>
      <motion.div className="absolute inset-0" initial={false} animate={{ clipPath: `circle(${phase === 'open' ? 620 : 0}px at ${ICON.x}px ${ICON.y}px)` }} transition={phase === 'open' ? { duration: 0.6, delay: 0.32, ease: [0.5, 0, 0.2, 1] } : { duration: phase === 'close' ? 0.45 : 0, ease: [0.6, 0, 0.3, 1] }}>
        <AppBody screen={screen} />
      </motion.div>
    </PhoneFrame>
  )
}

export function Download() {
  const root = useRef<HTMLElement>(null)
  const art = useRef<HTMLDivElement>(null)
  const arrived = useRef(false) // set once the first install has started
  const still = useReducedMotion()
  const seen = useInView(art, { amount: 0.4 })
  const [step, setStep] = useState<{ i: number; phase: Phase }>({ i: 0, phase: 'open' }) // the open app is also the still version
  const [paused, setPaused] = useState(false)
  const [path, setPath] = useState<{ x: number[]; y: number[]; size: number } | null>(null)
  const { i, phase } = step
  const running = seen && !paused && !still
  const go = (n: number) => { if (running && arrived.current && n !== i) setStep({ i: n, phase: 'load' }) }

  useEffect(() => {
    if (!running) return
    if (!arrived.current) {
      const t = setTimeout(() => { arrived.current = true; setStep({ i: 0, phase: 'load' }) }, 1300)
      return () => clearTimeout(t)
    }
    const [next, ms] = PHASES[phase]
    const t = setTimeout(() => {
      if (next === 'fly') {
        // measured at take-off, so the jump is right at any screen size
        const box = root.current!.getBoundingClientRect()
        const a = root.current!.querySelector(`[data-glyph="${stores[i].id}"]`)!.getBoundingClientRect()
        const b = root.current!.querySelector('[data-dot]')!.getBoundingClientRect()
        const from = [a.x + a.width / 2 - box.x, a.y + a.height / 2 - box.y], to = [b.x + b.width / 2 - box.x, b.y + b.height / 2 - box.y]
        setPath({ x: [from[0], (from[0] + to[0]) / 2, to[0]], y: [from[1], Math.min(from[1], to[1]) - 110, to[1]], size: b.width })
      }
      setStep({ i: next === 'load' ? (i + 1) % stores.length : i, phase: next })
    }, ms)
    return () => clearTimeout(t)
  }, [running, phase, i])

  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] })
  const spin = useTransform(scrollYProgress, [0, 1], [-110, 70])
  const drift = useTransform(scrollYProgress, [0, 1], [70, -70])
  const live = stores.some((s) => s.url)
  const view = { once: true, amount: 0 } as const
  const enter = (rotate: number) => (seen || arrived.current || still ? { y: 0, rotate } : undefined)

  return (
    <section ref={root} id="download" data-step={`${i}-${phase}`} className="relative overflow-hidden bg-lemon">
      <div className="wrap grid gap-12 pt-20 lg:grid-cols-[1.25fr_1fr] lg:pt-28">
        <div className="relative z-10 lg:pb-28">
          <h2 data-title="none" className="display text-[clamp(2.75rem,7vw,6.25rem)]">{['Android', 'or iPhone.', 'Same crew.'].map((l, n) => <motion.span key={l} className="block origin-left" initial={{ y: 90, rotate: 5 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ ...LAND, delay: n * 0.09 }}>{l}{' '}</motion.span>)}</h2>
          <p className="mt-6 max-w-[42ch] text-xl leading-relaxed">{live ? 'Pick your store and bring your gym with you.' : 'Calfit is on its way to these stores. Until then, the full demo runs in your browser.'}</p>
          <div className="mt-10 space-y-8">
            {['Android', 'iPhone'].map((p) => (
              <div key={p}>
                <h3 className="mb-3 text-xl font-extrabold">{p}</h3>
                <ul className="grid gap-3 sm:grid-cols-2">{stores.map((s, n) => s.platform === p && (
                  <motion.li key={s.id} onPointerEnter={(e) => e.pointerType === 'mouse' && go(n)} initial={{ scale: 0.7, y: 70, rotate: n % 2 ? 5 : -5 }} whileInView={{ scale: 1, y: 0, rotate: 0 }} viewport={view} transition={{ ...LAND, delay: 0.1 + n * 0.1 }}><Store {...s} active={running && arrived.current && i === n && phase !== 'close'} /></motion.li>
                ))}</ul>
              </div>
            ))}
          </div>
        </div>
        <div ref={art} className="relative h-[470px] lg:h-auto lg:min-h-[640px]">
          <motion.svg aria-hidden="true" viewBox="0 0 100 100" className="absolute left-1/2 top-1/2 -ml-[430px] -mt-[430px] size-[860px] max-sm:-ml-[300px] max-sm:-mt-[260px] max-sm:size-[600px]" style={{ rotate: spin }}><path d={RING} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="13" strokeLinecap="round" /></motion.svg>
          <motion.div aria-hidden="true" style={{ y: drift }} className="absolute left-1/2 top-16 -ml-[235px] max-sm:-ml-[205px] lg:top-28">
            <motion.div initial={{ y: 760, rotate: -30 }} animate={enter(-7)} transition={{ type: 'spring', stiffness: 75, damping: 11 }}>
              <motion.div animate={running && phase === 'open' ? { rotate: [0, -4, 1.5, 0], x: [0, -14, 4, 0] } : { rotate: 0, x: 0 }} transition={{ duration: 0.7 }}><Phone screen="tracker" /></motion.div>
            </motion.div>
          </motion.div>
          <div className="absolute left-1/2 top-0 -ml-[45px] max-sm:-ml-[75px]">
            <motion.div initial={{ y: 760, rotate: 32 }} animate={enter(6)} transition={{ type: 'spring', stiffness: 75, damping: 11, delay: 0.14 }}><Installer phase={phase} screen={SCREEN[i]} /></motion.div>
          </div>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play animation' : 'Pause animation'} className="absolute bottom-5 right-0 z-20 grid size-12 place-items-center rounded-full bg-white shadow-lg transition active:scale-95 motion-reduce:hidden">{paused ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />}</button>
        </div>
      </div>
      {phase === 'fly' && path && !still && (
        <motion.span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-30 rounded-full bg-white shadow-[0_8px_18px_rgba(18,18,26,.25)]" style={{ width: path.size, height: path.size, marginLeft: -path.size / 2, marginTop: -path.size / 2 }}
          initial={{ x: path.x[0], y: path.y[0], scale: 0.3 }} animate={{ x: path.x, y: path.y, scale: [0.3, 1.5, 1] }} transition={{ duration: 0.76, times: [0, 0.48, 1], x: { duration: 0.76, ease: 'linear' }, y: { duration: 0.76, times: [0, 0.45, 1], ease: ['easeOut', 'easeIn'] } }} />
      )}
    </section>
  )
}
