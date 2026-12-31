'use client'
import { useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Moon, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { LinkBtn } from './ui'

type Phase = 'before' | 'press' | 'after'
const NEXT: Record<Phase, [Phase, number]> = { before: ['press', 2000], press: ['after', 400], after: ['before', 3000] }
const GOAL = 14 // days to the badge
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const REST = 2 // index in DAYS
const ITEMS = [
  ['Streak', 'Your day count and the last 7 days at a glance: a check for each check-in, a moon for a rest day.'],
  ['Check in', 'One tap opens the scanner, ready for the QR code at your gym’s front desk.'],
  ['Next badge', 'See how close your next badge is.'],
] as const

/** Both versions share one grid cell, so swapping them never moves anything around them. */
const Swap = ({ done, a, b }: { done: boolean; a: ReactNode; b: ReactNode }) => (
  <span className="hw-swap"><span data-on={!done}>{a}</span><span data-on={done}>{b}</span></span>
)

/** The three Android widgets. Sizes are in `--u`, 1/320 of the streak card's width; see globals.css. */
export function Widgets({ phase }: { phase: Phase }) {
  const done = phase === 'after'
  return (
    <div className="hw" data-phase={phase}>
      <div className="hw-card hw-streak">
        <div className="hw-head">
          <b className="hw-count">1<Swap done={done} a="1" b="2" /></b>
          <p className="hw-label"><b>day streak</b><Swap done={done} a="Check in today to keep it going." b="Done for today." /></p>
        </div>
        <div className="hw-days">
          {DAYS.map((d, i) => (
            <span key={i}>{d}<i className={i === REST ? 'hw-rest' : i === 6 ? 'hw-today' : ''}>{i === REST ? <Moon strokeWidth={2.4} /> : <Check strokeWidth={3.4} />}</i></span>
          ))}
        </div>
      </div>
      <div className="hw-card hw-checkin">
        <span className="hw-icon">
          <Swap done={done} a={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"><path d="M2 7.5V5a3 3 0 0 1 3-3h2.5M16.5 2H19a3 3 0 0 1 3 3v2.5M22 16.5V19a3 3 0 0 1-3 3h-2.5M7.5 22H5a3 3 0 0 1-3-3v-2.5M6 12h12" /></svg>} b={<Check strokeWidth={3.2} />} />
        </span>
        <b className="hw-title"><Swap done={done} a="Check in" b="Checked in" /></b>
        <span className="hw-sub"><Swap done={done} a="Tap to scan" b="Done for today" /></span>
      </div>
      <div className="hw-card hw-badge">
        <svg viewBox="0 0 160 160" fill="none" strokeWidth="14.5">
          <circle cx="80" cy="68.5" r="41.5" stroke="#ece7ef" />
          <circle className="hw-arc" cx="80" cy="68.5" r="41.5" stroke="#1b1826" strokeLinecap="round" pathLength={GOAL} transform="rotate(-90 80 68.5)" />
          <circle className="hw-dot" cx="80" cy="27" r="9.8" fill="#6a48dd" stroke="#fff" strokeWidth="2.6" />
        </svg>
        <b className="hw-mid"><Swap done={done} a="11" b="12" /></b>
        <b className="hw-left"><Swap done={done} a="3" b="2" /> more days to badge</b>
      </div>
    </div>
  )
}

/** Phone home screen sized by its container. The squares stand in for other apps, as in the download section. */
const HomeScreen = ({ phase }: { phase: Phase }) => (
  <div aria-hidden="true" className="relative w-full rounded-[46px] bg-ink p-[9px] text-ink shadow-2xl">
    <div className="absolute left-1/2 top-[17px] z-10 h-6 w-20 -translate-x-1/2 rounded-full bg-ink" />
    <div className="flex aspect-[262/465] flex-col overflow-hidden rounded-[38px] bg-page px-[4.5%] pb-[4.5%] pt-14">
      <Widgets phase={phase} />
      <div className="mt-[8%] grid grid-cols-4 gap-[6%] px-[5%]">{['bg-page', 'bg-white', 'bg-pale', 'bg-pale'].map((c, i) => <span key={i} className={`aspect-square rounded-[28%] ${c}`} />)}</div>
      <div className="mt-auto grid grid-cols-4 gap-[6%] rounded-[28px] bg-white/60 p-[5%]">{['bg-pale', 'bg-ink', 'bg-lav', 'bg-page'].map((c) => <span key={c} className={`aspect-square rounded-[28%] ${c}`} />)}</div>
    </div>
  </div>
)

export function HomeWidgets() {
  const art = useRef<HTMLDivElement>(null)
  const seen = useInView(art, { amount: 0.35 })
  const still = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('after') // also what people see without JavaScript
  const [paused, setPaused] = useState(false)

  // rewind while the demo is off screen, so it always opens on the "before" state
  useEffect(() => { if (!seen && !still) setPhase('before') }, [seen, still])
  useEffect(() => {
    if (!seen || paused || still) return
    const [next, ms] = NEXT[phase]
    const t = setTimeout(() => setPhase(next), ms)
    return () => clearTimeout(t)
  }, [seen, paused, still, phase])

  return (
    <section id="widgets" className="bg-app py-20 lg:py-32">
      <div className="wrap grid gap-x-12 gap-y-12 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-[auto_1fr]">
        <div>
          <h2 data-title="roll" className="display text-[clamp(2.75rem,7vw,6.25rem)]">Your streak, on your home screen.</h2>
          <p className="mt-6 max-w-[42ch] text-xl leading-relaxed">See your progress and get to check-in without hunting for the app.</p>
        </div>
        <div ref={art} className="relative mx-auto w-full max-w-[390px] self-center lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div data-rise><div data-tilt="9" className="rounded-[46px]"><HomeScreen phase={still ? 'after' : phase} /></div></div>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play widget animation' : 'Pause widget animation'} className="absolute -bottom-4 -right-2 z-20 grid size-12 place-items-center rounded-full bg-white shadow-lg transition active:scale-95 motion-reduce:hidden">{paused ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />}</button>
        </div>
        <div>
          <ul data-land="side" className="grid gap-7 sm:grid-cols-3 lg:grid-cols-1">{ITEMS.map(([title, text]) => (
            <li key={title}><h3 className="text-2xl font-extrabold tracking-tight">{title}</h3><p className="mt-1 max-w-[44ch] text-lg leading-relaxed">{text}</p></li>
          ))}</ul>
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3"><LinkBtn href="#download">Get the app<ArrowRight size={19} /></LinkBtn><p className="font-bold text-mute">Widgets are for Android.</p></div>
        </div>
      </div>
    </section>
  )
}
