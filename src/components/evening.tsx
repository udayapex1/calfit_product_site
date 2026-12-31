'use client'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CircleScreen, Phone, Plate, SCREENS, type ScreenName } from './phone'

const Record = (
  <div className="flex h-full flex-col items-center justify-center gap-5 text-center">
    <Plate size={214} />
    <div><p className="text-[26px] font-extrabold leading-none tracking-tight">New best</p><p className="mt-2 text-[12px] text-mute">Deadlift, up 5 kg</p></div>
    <span className="rounded-full bg-lav px-7 py-2.5 text-[12px] font-bold">Share it</span>
  </div>
)
type Beat = { at: string; screen: ScreenName; view?: ReactNode; bg: string; clock: string; dark?: boolean; turn: number; title: string; text: string }
const BEATS: Beat[] = [
  { at: '17:20', screen: 'home', bg: '#f0ebf8', clock: '#b7a0fb', turn: -16, title: 'Three friends are in. You’re on the sofa.', text: 'Your streak, your week and your friends’ stories share one screen. So does the reason to get up.' },
  { at: '18:02', screen: 'scan', bg: '#b7a0fb', clock: '#ffffff', turn: 14, title: 'Hold. Scan. You’re in.', text: 'Scan the code at the front desk, or tap your phone on the gym tag. The code changes every 30 seconds, so nobody checks in from home.' },
  { at: '18:47', screen: 'home', view: Record, bg: '#d9ccfd', clock: '#ffffff', turn: -12, title: 'Lift more than your best, get a plate.', text: 'Log your sets as you go. Workouts stay private. A new record is yours to share.' },
  { at: '19:30', screen: 'circle', bg: '#b7a0fb', clock: '#ffffff', turn: 12, title: 'Everyone in. Plus one.', text: 'The ring fills as each friend checks in. The streak you share grows only on days all of you came. Miss one and it’s back to zero.' },
  { at: '22:10', screen: 'aura', bg: '#1b1826', clock: '#b7a0fb', dark: true, turn: -14, title: 'Third in your gym. For now.', text: 'Aura boards rank streaks, strength, volume and check-ins. Strength is adjusted for body weight, so every size can win.' },
]

function Filling() {
  const [n, setN] = useState(1)
  useEffect(() => { const t = setInterval(() => setN((d) => Math.min(5, d + 1)), 700); return () => clearInterval(t) }, [])
  return <CircleScreen inToday={n} />
}

/** One figure of the clock: a strip of ten that rolls to the right place. */
const Figure = ({ n }: { n: number }) => (
  <span className="inline-block h-[1em] overflow-hidden"><span className="block transition-transform duration-700 ease-[cubic-bezier(.3,1.2,.4,1)]" style={{ transform: `translateY(${-n}em)` }}>{Array.from({ length: 10 }, (_, i) => <span key={i} className="block h-[1em] text-center leading-[1em]">{i}</span>)}</span></span>
)

/** The product tour, told as one evening. Scrolling moves the clock; the phone shows the app at that minute. */
export function Evening() {
  const ref = useRef<HTMLElement>(null)
  const [i, setI] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (p) => setI(Math.max(0, Math.min(BEATS.length - 1, Math.floor(p * BEATS.length)))))
  const b = BEATS[i]
  return (
    <section id="evening" ref={ref} aria-label="One evening with Calfit" className="relative scroll-mt-0" style={{ height: `${BEATS.length * 95}vh` }}>
      <div className="evening sticky top-0 h-svh min-h-[600px] overflow-hidden transition-colors duration-700" style={{ backgroundColor: b.bg, color: b.dark ? '#fff' : undefined }}>
        <p aria-hidden="true" className="evening-clock display absolute inset-x-0 flex justify-center tabular-nums transition-colors duration-700" style={{ color: b.clock }}>
          {[...b.at].map((c, k) => (c === ':' ? <span key={k} className="leading-[.86em]">:</span> : <Figure key={k} n={+c} />))}
        </p>
        <div className="evening-phone absolute left-1/2 [perspective:1400px]">
          <motion.div animate={{ rotateY: b.turn, rotateZ: b.turn * -0.22 }} transition={{ type: 'spring', stiffness: 70, damping: 15 }}>
            <Phone screen={b.screen}>
              <AnimatePresence initial={false}>
                <motion.div key={b.at} className="absolute inset-0 flex flex-col gap-2.5" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
                  {b.screen === 'circle' ? <Filling /> : b.view ?? SCREENS[b.screen]}
                </motion.div>
              </AnimatePresence>
            </Phone>
          </motion.div>
        </div>
        <ol className="wrap absolute inset-x-0 bottom-28 lg:inset-y-0 lg:h-full">
          {BEATS.map((x, k) => (
            <li key={x.at} className={`evening-text transition-[opacity,translate] duration-500 ${k % 2 ? 'evening-right' : ''} ${k === i ? '' : `opacity-0 ${k < i ? '-translate-y-6' : 'translate-y-6'}`}`}>
              <h2 data-title="none" className="display text-[clamp(1.9rem,3.1vw,3.2rem)] leading-none"><span className="sr-only">{x.at}. </span>{x.title}</h2>
              <p className="mt-3 max-w-[38ch] text-base leading-snug lg:mt-5 lg:text-xl lg:leading-relaxed">{x.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
