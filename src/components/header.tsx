import Link from 'next/link'
import { demo } from '@/lib/site'
import { DockNav } from './dock-nav'
import { Logo } from './logo'
import { LinkBtn } from './ui'

/** Logo and demo button at the top. The navigation is the dock at the bottom, as in the app. */
export const Header = () => (
  <>
    <a href="#main" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-ink px-5 py-3 font-bold text-white focus:translate-y-0">Skip to content</a>
    <header className="site-header pointer-events-none fixed inset-x-0 top-4 z-50">
      <div className="wrap flex items-center justify-between *:pointer-events-auto">
        <Link href="/" aria-label="Calfit home" className="logo-hover flex min-h-12 items-center rounded-full bg-white pl-4 pr-5"><Logo size={24} /></Link>
        <LinkBtn sm variant="light" href="/#download" className="min-h-12">Get the app</LinkBtn>
      </div>
    </header>
    <DockNav />
  </>
)
