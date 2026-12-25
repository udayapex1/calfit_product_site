'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { CircleScreen, Phone, SCREENS, type ScreenName } from './phone'
import { LinkBtn } from './ui'

const CHAPTERS: { screen: ScreenName; bg: string; tone: string; title: string; text: string; points: string[]; to: string; cta: string }[] = [
  { screen: 'home', bg: '#b7a0fb', tone: 'max-lg:bg-lav', title: 'Open it. See who’s in.', text: 'Your streak, this week and your gym friends’ stories sit on one screen. The ring round each face shows their week of check-ins.', points: ['Your streak and this week at a glance', 'Stories from your gym friends, gone in 24 hours', 'Check in straight from your streak card'], to: '#feed', cta: 'See the feed' },
  { screen: 'scan', bg: '#f0ebf8', tone: 'max-lg:bg-page', title: 'Hold. Scan. You’re in.', text: 'Hold the centre button to scan the code at the front desk, or just tap your phone on the gym tag. One check-in a day, from any screen.', points: ['The code at the desk changes every 30 seconds', 'Tap the gym tag, even with the app closed', 'Only real gym check-ins count'], to: '#check-in', cta: 'How check-in works' },
  { screen: 'circle', bg: '#d9ccfd', tone: 'max-lg:bg-pale', title: 'Everyone in. Plus one.', text: 'Add your homies to your circle. The ring fills as each of you checks in, and your homie streak goes up only on days everyone came.', points: ['Poke anyone who isn’t in yet', 'One miss and it goes back to zero', 'Days the gym is closed are safe'], to: '#circle', cta: 'Meet the circle' },
  { screen: 'aura', bg: '#b7a0fb', tone: 'max-lg:bg-lav', title: 'Boards where every size can win.', text: 'Aura ranks your gym, your city or your friends by streak, strength, volume or check-ins. Strength is adjusted for body weight.', points: ['See how far behind the next person you are', 'Strength counts verified lifts only', 'City, strength and volume boards are opt-in'], to: '#aura', cta: 'Explore Aura' },
]

function LiveScreen({ screen }: { screen: ScreenName }) {
  const [n, setN] = useState(1)
  useEffect(() => {
    if (screen !== 'circle') return
    setN(1)
    const t = setInterval(() => setN((d) => { if (d >= 4) clearInterval(t); return Math.min(5, d + 1) }), 1100)
    return () => clearInterval(t)
  }, [screen])
  return (
    <Phone screen={screen}>
      <AnimatePresence initial={false}>
        <motion.div key={screen} className="absolute inset-0 flex flex-col gap-2.5" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
          {screen === 'circle' ? <CircleScreen inToday={n} /> : SCREENS[screen]}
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
              <div className="mt-9"><LinkBtn href={'/features' + c.to}>{c.cta}<ArrowRight size={19} /></LinkBtn></div>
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
