'use client'
import { ArrowRight, ChevronsLeftRight } from 'lucide-react'
import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { price } from '@/lib/site'
import { Phone } from './phone'
import { ClientList, HourBars } from './roles'
import { LinkBtn } from './ui'

const Title = ({ children }: { children: ReactNode }) => <h3 className="display text-[clamp(2.5rem,4.2vw,4.25rem)]">{children}</h3>
const BIG = 'mt-5 max-w-[34ch] text-xl leading-relaxed'

/** The same gym from both sides. On wide screens the front desk is a line you can drag; on small ones the sides stack. */
export function Desk() {
  const box = useRef<HTMLDivElement>(null)
  const [x, setX] = useState(50)
  const drag = (e: React.PointerEvent) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const b = box.current!.getBoundingClientRect()
    setX(Math.max(4, Math.min(96, ((e.clientX - b.left) / b.width) * 100)))
  }
  return (
    <section aria-labelledby="desk-title" className="bg-app pt-20 lg:pt-32">
      <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
        <h2 id="desk-title" className="display max-w-[12ch] text-[clamp(2.75rem,7vw,6.25rem)]">Two sides of one front desk.</h2>
        <p className="text-xl font-bold max-lg:hidden">Drag the desk to change sides.</p>
      </div>
      <div ref={box} style={{ '--x': `${x}%` } as CSSProperties} className="relative overflow-hidden lg:h-[720px]">
        <div className="on-ink bg-ink text-white lg:absolute lg:inset-0 lg:grid lg:grid-cols-2">
          <div className="flex items-center justify-center px-6 max-lg:hidden xl:px-16"><div className="w-full max-w-xl rounded-[36px] bg-white p-8 text-ink"><p className="mb-6 text-2xl font-extrabold tracking-tight">Trainers see who needs them</p><ClientList /></div></div>
          <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:pl-20 xl:pr-16">
            <Title>The gym’s side.</Title>
            <p className={`${BIG} text-white/80`}>Who came, who paid and which hours are full, without the paper register.</p>
            <div className="mt-6 max-w-xl"><HourBars /></div>
            <p className="mt-6 text-lg font-bold">Free for {price.trial}, then {price.month} per gym per month.</p>
            <div className="mt-6 flex flex-wrap gap-3"><LinkBtn variant="lav" href="/gyms">Calfit for gyms<ArrowRight size={19} /></LinkBtn><LinkBtn variant="light" href="/pricing">Pricing</LinkBtn></div>
          </div>
        </div>
        <div className="desk-front bg-lav lg:absolute lg:inset-0 lg:grid lg:grid-cols-2">
          <div className="flex items-center gap-10 px-6 py-16 max-sm:flex-col max-sm:items-start sm:px-10 lg:justify-end lg:pr-20">
            <div>
              <Title>Your side.</Title>
              <p className={BIG}>One button at the door. Then your friends, your streak and your place on the board.</p>
              <div className="mt-8"><LinkBtn href="/features">Every feature<ArrowRight size={19} /></LinkBtn></div>
            </div>
            <div className="max-xl:hidden"><Phone screen="home" /></div>
          </div>
          <div className="flex items-center justify-center gap-10 max-lg:hidden"><Phone screen="community" /><div className="max-xl:hidden"><Phone screen="aura" /></div></div>
        </div>
        <div className="max-lg:hidden">
          <input type="range" min={4} max={96} value={x} onChange={(e) => setX(+e.target.value)} aria-label="Move the front desk" aria-valuetext={x > 60 ? 'Mostly the member’s side' : x < 40 ? 'Mostly the gym’s side' : 'Both sides'} className="peer pointer-events-none absolute opacity-0" />
          <div onPointerDown={(e) => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId) }} onPointerMove={drag} className="group absolute inset-y-0 left-[var(--x)] w-16 -translate-x-1/2 cursor-ew-resize touch-none peer-focus-visible:[&>span:last-child]:outline-4 peer-focus-visible:[&>span:last-child]:outline-offset-4 peer-focus-visible:[&>span:last-child]:outline-acc">
            <span className="absolute inset-y-0 left-1/2 w-2 -translate-x-1/2 bg-white" />
            <span className="absolute left-1/2 top-1/2 grid size-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:scale-110"><ChevronsLeftRight size={30} strokeWidth={2.5} aria-hidden="true" /></span>
          </div>
        </div>
      </div>
    </section>
  )
}
