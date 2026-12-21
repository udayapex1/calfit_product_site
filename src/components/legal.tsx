import type { ReactNode } from 'react'
import { Headline } from './headline'
import { LegalNav } from './legal-nav'
import { PageShell } from './page-shell'

export type Section = [id: string, title: string, body: ReactNode]

/** Shared layout for the privacy policy and terms: intro on colour, contents list, readable column. */
export const Legal = ({ bg, title, date, intro, sections }: { bg: string; title: string; date: string; intro: ReactNode; sections: Section[] }) => (
  <PageShell bg={bg}>
    <div aria-hidden="true" className="read-bar fixed inset-x-0 top-0 z-[55] h-1.5 bg-ink" />
    <section className={`${bg} pb-16 pt-14 lg:pb-20 lg:pt-20`}>
      <div className="wrap">
        <Headline text={title} className="text-[clamp(3.25rem,9vw,8rem)]" />
        <p className="enter mt-5 text-xl font-bold">{date}</p>
        <div className="legal mt-10 max-w-[70ch] text-xl">{intro}</div>
      </div>
    </section>
    <div className="wrap grid gap-12 py-16 lg:grid-cols-[280px_1fr] lg:gap-20 lg:py-24">
      <LegalNav items={sections.map(([id, t]) => [id, t])} />
      <div className="min-w-0 max-w-[70ch] space-y-14">{sections.map(([id, t, body]) => <section key={id} id={id}><h2 className="text-3xl font-extrabold tracking-tight">{t}</h2><div className="legal mt-4 text-lg">{body}</div></section>)}</div>
    </div>
  </PageShell>
)
