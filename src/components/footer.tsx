import Link from 'next/link'
import { demo, nav, site } from '@/lib/site'
import { Wordmark } from './logo'

export const Footer = () => (
  <footer className="on-ink overflow-hidden bg-ink text-white">
    <div className="wrap flex flex-wrap items-start justify-between gap-8 pt-16">
      <p className="max-w-xs text-lg text-white/75">A social fitness app built around the gym you already train at.</p>
      <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 text-lg font-bold sm:grid-cols-3">
        {nav.map(([href, label]) => <Link key={href} href={href} className="flex min-h-11 items-center underline-offset-4 hover:underline">{label}</Link>)}
        <Link href="/#download" className="flex min-h-11 items-center underline-offset-4 hover:underline">Get the app</Link>
        <Link href="/delete-account" className="flex min-h-11 items-center underline-offset-4 hover:underline">Delete account</Link>
        <Link href="/terms" className="flex min-h-11 items-center underline-offset-4 hover:underline">Terms</Link>
        <a href={`mailto:${site.email}`} className="flex min-h-11 items-center underline-offset-4 hover:underline">Contact</a>
        <a href={demo()} className="flex min-h-11 items-center underline-offset-4 hover:underline">Live demo</a>
      </nav>
    </div>
    <div className="wrap mt-14 flex flex-wrap justify-between gap-2 text-sm text-white/70">
      <p>© 2026 {site.legalName}</p>
      <p>People, gyms and numbers shown here are fictional demo data.</p>
    </div>
    <div aria-hidden="true" className="mt-6 flex h-[21vw] justify-center overflow-hidden text-[31vw] leading-none text-white"><Wordmark size="31vw" color="#b7a0fb" /></div>
  </footer>
)
