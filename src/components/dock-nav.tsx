'use client'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Building2, Fingerprint, LayoutGrid, Shapes } from 'lucide-react'
import Link, { useLinkStatus } from 'next/link'
import { usePathname } from 'next/navigation'
import { demo, nav } from '@/lib/site'
import { Loader, Mark } from './logo'

const ICON = { '/gyms': Building2, '/features': LayoutGrid, '/design': Shapes, '/privacy': Fingerprint }

/** Looping mark while a slow page change is on its way. Used instead of loading.tsx, which would hide these static pages behind a script. */
function Waiting() {
  const { pending } = useLinkStatus()
  return pending ? <span className="late pointer-events-none fixed inset-x-0 bottom-32 grid place-items-center"><span className="grid size-28 place-items-center rounded-[32px] bg-lav text-ink"><Loader size={72} label="Loading page" /></span></span> : null
}

/** The app's bottom bar as the site's navigation. The ring round the centre button fills as you read down the page. */
export function DockNav() {
  const path = usePathname()
  const { scrollYProgress } = useScroll()
  const read = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })
  const item = ([href, label]: (typeof nav)[number]) => {
    const Icon = ICON[href], on = path === href
    return (
      <Link key={href} href={href} aria-current={on ? 'page' : undefined} className={`group flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-1 text-xs font-bold transition-colors sm:text-[13px] ${on ? 'text-lav' : 'text-white/80 hover:text-white'}`}>
        <Icon size={21} strokeWidth={2.2} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5" />{label}<Waiting />
      </Link>
    )
  }
  return (
    <nav aria-label="Main" className="dock on-ink fixed inset-x-0 z-50 mx-auto h-[66px] w-[min(94vw,480px)]">
      {/* three pieces, so the notch keeps its shape at any width */}
      <div aria-hidden="true" className="dock-bar absolute inset-0 flex drop-shadow-[0_0_1px_rgb(255_255_255/.55)]">
        <span className="flex-1 rounded-l-[33px] bg-ink" />
        <svg viewBox="0 0 104 66" className="-mx-px h-full w-[104px] shrink-0"><path fill="#1b1826" d="M0 0h8c9 0 12 5 15 12 5 13 15 23 29 23s24-10 29-23c3-7 6-12 15-12h8v66H0z" /></svg>
        <span className="flex-1 rounded-r-[33px] bg-ink" />
      </div>
      <div className="dock-bar relative flex h-full items-center px-2">
        {nav.slice(0, 2).map(item)}
        <span className="w-[84px] shrink-0" />
        {nav.slice(2).map(item)}
      </div>
      <Link href={demo()} aria-label="Try the app" className="dock-ring logo-hover absolute left-1/2 top-[-32px] grid size-[62px] -translate-x-1/2 place-items-center rounded-full hover:scale-110 active:scale-95">
        <span className="grid size-[52px] place-items-center rounded-full bg-lav"><Mark size={30} dot="#fff" /></span>
        <svg viewBox="0 0 62 62" aria-hidden="true" className="absolute inset-0 -rotate-90"><circle cx="31" cy="31" r="29" fill="none" stroke="#fff" strokeWidth="3.5" /><motion.circle cx="31" cy="31" r="29" fill="none" stroke="#6a48dd" strokeWidth="3.5" strokeLinecap="round" style={{ pathLength: read }} /></svg>
      </Link>
    </nav>
  )
}
