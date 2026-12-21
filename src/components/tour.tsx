'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { demo } from '@/lib/site'
import { Phone, SCREENS, Tracker, type ScreenName } from './phone'
import { LinkBtn } from './ui'

const CHAPTERS: { screen: ScreenName; bg: string; tone: string; title: string; text: string; points: string[]; to: string; cta: string }[] = [
  { screen: 'dashboard', bg: '#ffe24a', tone: 'max-lg:bg-lemon', title: 'Open it. Know what today is.', text: 'Your plan, your class and your streak sit on one screen, so deciding what to do takes less time than finding a locker.', points: ['Today’s workout from your coach', 'One-tap check-in at your gym', 'Streaks that count short sessions too'], to: '/app', cta: 'Open the dashboard' },
  { screen: 'tracker', bg: '#a9caff', tone: 'max-lg:bg-sky', title: 'Tick a set. The rest is automatic.', text: 'Marking a set done starts your rest timer, adds up your volume and checks for a personal record.', points: ['Sets, reps and weight in kg or lb', 'Rest timer that starts itself', 'Records and history for every lift'], to: '/workout', cta: 'Log a workout' },
  { screen: 'feed', bg: '#ffbd59', tone: 'max-lg:bg-sun', title: 'The people who notice when you skip.', text: 'A feed made of real training: sessions, records and streaks from the members you share a floor with.', points: ['Share a workout summary or a photo', 'Comment, cheer and message', 'Follow friends at other gyms'], to: '/feed', cta: 'Open the feed' },
  { screen: 'board', bg: '#b7a0fb', tone: 'max-lg:bg-lav', title: 'A leaderboard beginners can climb.', text: 'You are scored on progress against your own past, so a first-year lifter can outrank the strongest person in the room.', points: ['Weekly and monthly boards', 'Your gym, your friends or everyone', 'Opt out at any time'], to: '/leaderboard', cta: 'See the board' },
]

function LiveScreen({ screen }: { screen: ScreenName }) {
  const [done, setDone] = useState(0)
  useEffect(() => {
    if (screen !== 'tracker') return
    setDone(0)
    const t = setInterval(() => setDone((d) => { if (d >= 3) clearInterval(t); return Math.min(4, d + 1) }), 900)
    return () => clearInterval(t)
  }, [screen])
  return (
    <Phone screen={screen}>
      <AnimatePresence initial={false}>
        <motion.div key={screen} className="absolute inset-0 flex flex-col gap-2.5" initial={{ y: 520 }} animate={{ y: 0 }} exit={{ y: -520 }} transition={{ type: 'spring', stiffness: 130, damping: 20 }}>
          {screen === 'tracker' ? <Tracker done={done} /> : SCREENS[screen]}
        </motion.div>
      </AnimatePresence>
    </Phone>
  )
}

export function Tour() {
  const [active, setActive] = useState(0)
  const items = useRef<(HTMLElement | null)[]>([])
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(items.current.indexOf(e.target as HTMLElement))), { rootMargin: '-50% 0px -50% 0px' })
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <section aria-label="Product tour" className="transition-[background-color] duration-500" style={{ backgroundColor: CHAPTERS[active].bg }}>
      <div className="lg:wrap lg:grid lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <div>
          {CHAPTERS.map((c, i) => (
            <article key={c.screen} ref={(el) => { items.current[i] = el }} className={`flex flex-col justify-center px-5 py-16 sm:px-10 lg:min-h-screen lg:px-0 ${c.tone}`}>
              <h2 className="display max-w-[12ch] text-[clamp(2.75rem,6vw,5.5rem)]">{c.title}</h2>
              <p className="mt-6 max-w-[46ch] text-xl leading-relaxed">{c.text}</p>
              <ul data-land="side" className="mt-6 space-y-2.5">{c.points.map((p) => <li key={p} className="flex items-center gap-3 text-lg font-bold"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-white"><Check size={15} strokeWidth={3} /></span>{p}</li>)}</ul>
              <div className="mt-9"><LinkBtn href={demo(c.to)}>{c.cta}<ArrowRight size={19} /></LinkBtn></div>
              <div className="mt-12 flex justify-center lg:hidden"><div data-rise><Phone screen={c.screen} /></div></div>
            </article>
          ))}
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-0 flex h-screen items-center justify-center pt-16"><div className="origin-center xl:scale-[1.12]"><div data-tilt="12" className="rounded-[46px]"><LiveScreen screen={CHAPTERS[active].screen} /></div></div></div>
        </div>
      </div>
    </section>
  )
}
