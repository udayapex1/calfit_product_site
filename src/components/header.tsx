'use client'
import { Menu, X } from 'lucide-react'
import Link, { useLinkStatus } from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { demo, nav } from '@/lib/site'
import { Loader, Logo } from './logo'
import { LinkBtn } from './ui'

/** Looping mark while a slow page change is on its way. Used instead of loading.tsx, which would hide these static pages behind a script. */
function Waiting() {
  const { pending } = useLinkStatus()
  return pending ? <span className="late pointer-events-none fixed inset-0 grid place-items-center"><span className="grid size-32 place-items-center rounded-[36px] bg-lav"><Loader size={84} label="Loading page" /></span></span> : null
}

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const links = (cls: (on: boolean) => string) => nav.map(([href, label]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? 'page' : undefined} className={cls(path === href)}>{label}<Waiting /></Link>
  ))
  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-ink px-5 py-3 font-bold text-white focus:translate-y-0">Skip to content</a>
      <header className="fixed inset-x-0 top-3 z-50 mx-auto w-full max-w-[82rem] px-3" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
        <div className="flex items-center justify-between gap-3 rounded-full bg-white py-2 pl-5 pr-2 shadow-[0_8px_30px_rgba(18,18,26,.1)]">
          <Link href="/" aria-label="Calfit home" className="logo-hover" onClick={() => setOpen(false)}><Logo size={25} /></Link>
          <nav aria-label="Main" className="hidden gap-1 md:flex">
            {links((on) => `flex min-h-11 items-center rounded-full px-5 font-bold transition ${on ? 'bg-page' : 'hover:bg-app'}`)}
          </nav>
          <div className="flex items-center gap-1.5">
            <LinkBtn sm href={demo()}>Try the demo</LinkBtn>
            <button type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full bg-app md:hidden">{open ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {open && <nav id="mobile-nav" aria-label="Main" className="mt-2 grid gap-1 rounded-[32px] bg-white p-3 shadow-xl md:hidden">{links((on) => `flex min-h-14 items-center rounded-full px-5 text-xl font-extrabold ${on ? 'bg-page' : ''}`)}</nav>}
      </header>
    </>
  )
}
