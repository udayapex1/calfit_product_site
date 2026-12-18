import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Closing } from '@/components/closing'
import { PageShell } from '@/components/page-shell'
import { ClientList, HourBars } from '@/components/roles'
import { LinkBtn } from '@/components/ui'
import { Booking, Challenges, Chat, CheckIn, Controls, FeedPost, Formula, SetLogger, Strength, TrainerOfMonth } from '@/components/widgets'
import { demo } from '@/lib/site'

export const metadata: Metadata = { title: 'Features', description: 'Workout logging, community, challenges, trainer tools and a gym dashboard. Try each Calfit feature right on the page.' }

const GROUPS = [['train', 'Train', 'bg-sky'], ['belong', 'Belong', 'bg-sun'], ['compete', 'Compete', 'bg-lav'], ['run', 'Run a gym', 'bg-ink text-white'], ['control', 'Stay in control', 'bg-lemon']] as const

function Group({ id, title, text, href, cta, children }: { id: (typeof GROUPS)[number][0]; title: string; text: string; href: string; cta: string; children: ReactNode }) {
  const tone = GROUPS.find((g) => g[0] === id)![2], dark = id === 'run'
  return (
    <section id={id} className={`py-20 lg:py-28 ${tone} ${dark ? 'on-ink' : ''}`}>
      <div className="wrap">
        <div className="mb-12 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <h2 className="display max-w-[13ch] text-[clamp(2.75rem,6.5vw,6rem)]">{title}</h2>
          <div><p className="max-w-[44ch] text-xl leading-relaxed">{text}</p><LinkBtn sm variant={dark ? 'lemon' : 'ink'} href={href} className="mt-5">{cta}<ArrowRight size={17} /></LinkBtn></div>
        </div>
        <div className="space-y-5 text-ink">{children}</div>
      </div>
    </section>
  )
}

export default function Features() {
  return (
    <PageShell bg="bg-page">
      <section className="bg-page pb-16 pt-16 lg:pb-24 lg:pt-24">
        <div className="wrap">
          <h1 className="display max-w-[12ch] text-[clamp(3.25rem,9vw,8.5rem)]">Don’t read the features. Press them.</h1>
          <p className="mt-7 max-w-[46ch] text-xl leading-relaxed">Everything below works. Tick sets, book a class, message Priya, finish a challenge.</p>
          <nav aria-label="Feature groups" className="mt-9 flex flex-wrap gap-2">{GROUPS.map(([id, label, tone]) => <a key={id} href={`#${id}`} className={`flex min-h-12 items-center rounded-full px-6 text-lg font-bold transition hover:-translate-y-0.5 ${tone}`}>{label}</a>)}</nav>
        </div>
      </section>
      <Group id="train" title="Two taps per set." text="Adjust the weight, tick the box. Push the last set past 80 kg to beat the record." href={demo('/workout')} cta="Log a full workout">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]"><SetLogger /><Strength /></div>
        <Booking />
      </Group>
      <Group id="belong" title="Your gym, between sessions too." text="Posts come from real training, so the feed stays about the work." href={demo('/feed')} cta="Browse the community">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]"><FeedPost /><div className="grid gap-5"><CheckIn /><Chat /></div></div>
      </Group>
      <Group id="compete" title="Win against last month’s you." text="Weekly and club challenges, milestones worth posting, and a score that publishes its own formula." href={demo('/challenges')} cta="Join a challenge">
        <Challenges /><Formula />
      </Group>
      <Group id="run" title="Coaching and club, one view." text="Trainers assign plans and follow progress. Owners see busy hours, arrivals and engagement." href={demo('/gym')} cta="Open the gym dashboard">
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="rounded-[36px] bg-white p-6 sm:p-8"><h3 className="mb-5 text-2xl font-extrabold tracking-tight">Plan adherence</h3><ClientList /></section>
          <TrainerOfMonth />
        </div>
        <section className="rounded-[36px] bg-white p-6 sm:p-8"><h3 className="mb-5 text-2xl font-extrabold tracking-tight">Check-ins by hour</h3><HourBars peak="bg-sun" /></section>
      </Group>
      <section id="control" className="bg-lemon py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div><h2 className="display max-w-[10ch] text-[clamp(2.75rem,6.5vw,6rem)]">Seen only as much as you like.</h2><p className="mt-6 max-w-[42ch] text-xl leading-relaxed">Four switches in Settings decide who finds you and what reaches you.</p><Link href="/privacy" className="mt-6 inline-flex min-h-11 items-center gap-2 text-lg font-extrabold underline decoration-2 underline-offset-8">Read the privacy policy<ArrowRight size={18} /></Link></div>
          <Controls />
        </div>
      </section>
      <Closing more={false} />
    </PageShell>
  )
}
