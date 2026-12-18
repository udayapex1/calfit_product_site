import type { ReactNode } from 'react'
import { PageShell } from './page-shell'

export type Section = [id: string, title: string, body: ReactNode]

/** Shared layout for the privacy policy and terms: intro on colour, contents list, readable column. */
export const Legal = ({ bg, title, date, intro, sections }: { bg: string; title: string; date: string; intro: ReactNode; sections: Section[] }) => (
  <PageShell bg={bg}>
    <section className={`${bg} pb-16 pt-14 lg:pb-20 lg:pt-20`}>
      <div className="wrap">
        <h1 className="display text-[clamp(3.25rem,9vw,8rem)]">{title}</h1>
        <p className="mt-5 text-xl font-bold">{date}</p>
        <div className="legal mt-10 max-w-[70ch] text-xl">{intro}</div>
      </div>
    </section>
    <div className="wrap grid gap-12 py-16 lg:grid-cols-[280px_1fr] lg:gap-20 lg:py-24">
      <nav aria-label="On this page" className="h-fit lg:sticky lg:top-28"><ol>{sections.map(([id, t]) => <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center font-bold text-mute underline-offset-4 hover:text-ink hover:underline">{t}</a></li>)}</ol></nav>
      <div className="min-w-0 max-w-[70ch] space-y-14">{sections.map(([id, t, body]) => <section key={id} id={id}><h2 className="text-3xl font-extrabold tracking-tight">{t}</h2><div className="legal mt-4 text-lg">{body}</div></section>)}</div>
    </div>
  </PageShell>
)
