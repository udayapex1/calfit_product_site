import type { ReactNode } from 'react'
import { Headline } from './headline'
import { LegalNav } from './legal-nav'
import { PageShell } from './page-shell'

export type Section = [id: string, title: string, body: ReactNode]

/** Shared layout for the privacy policy and terms: intro on colour, contents list, numbered sections. */
export const Legal = ({ bg, title, date, intro, extra, sections }: { bg: string; title: string; date: string; intro: ReactNode; extra?: ReactNode; sections: Section[] }) => (
  <PageShell bg={bg}>
    <section className={`${bg} pb-16 pt-14 lg:pb-24 lg:pt-20`}>
      <div className="wrap">
        <Headline text={title} className="text-[clamp(3.25rem,11.5vw,10.5rem)]" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr] lg:gap-20"><p className="enter text-xl font-bold">{date}</p><div className="legal max-w-[62ch] text-xl">{intro}</div></div>
        {extra}
      </div>
    </section>
    <div className="wrap grid gap-10 py-12 lg:grid-cols-[280px_1fr] lg:gap-20 lg:py-24">
      <LegalNav items={sections.map(([id, t]) => [id, t])} />
      <div className="min-w-0">{sections.map(([id, t, body]) => {
        const [, n, name] = t.match(/^(\d+)\.\s*(.*)$/) ?? [t, '', t]
        return <section key={id} id={id} className="border-t-2 border-ink py-10 first:border-0 first:pt-0 lg:py-14 lg:first:pt-0"><h2 data-title="none" className="display flex gap-[.45em] text-[clamp(2rem,4vw,3.25rem)] leading-[1.02]">{n && <span className="tabular-nums text-acc">{n}<span className="sr-only">.</span></span>}<span>{name}</span></h2><div className="legal mt-6 text-lg">{body}</div></section>
      })}</div>
    </div>
  </PageShell>
)
