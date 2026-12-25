import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import { PageShell } from '@/components/page-shell'

export const metadata: Metadata = { title: 'Try the app', description: 'The real Calfit app, running in your browser on sample data. Join with the gym code IRON24.' }

const STEPS = [
  ['Join', <>Tap Get started and enter the gym code <b className="rounded-md bg-white px-1.5 font-extrabold tracking-wider">IRON24</b>.</>],
  ['Check in', 'Hold the centre button, then tap the square on the scanner.'],
  ['Look around', 'Tap the centre button for your circle. Aura, Community and You are in the bar.'],
] as const

export default function Try() {
  return (
    <PageShell bg="bg-lav">
      <section className="bg-lav pb-20 pt-10 lg:pb-28 lg:pt-16">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
          <div>
            <h1 className="display max-w-[10ch] text-[clamp(3rem,7.5vw,7rem)]">The real app, right here.</h1>
            <p className="mt-6 max-w-[42ch] text-xl leading-relaxed">This is Calfit itself, running in your browser on made-up people and numbers. Nothing you type leaves your browser.</p>
            <ol className="mt-8 space-y-4">{STEPS.map(([t, d], i) => <li key={t} className="flex gap-4"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink font-extrabold text-white">{i + 1}</span><p className="text-lg leading-snug"><b className="block">{t}</b>{d}</p></li>)}</ol>
            <p className="mt-8 max-w-[46ch] text-mute">The camera, the gym tag and sharing work on a phone, not in this preview.</p>
            <a href="/app" target="_blank" rel="noopener" className="mt-6 inline-flex min-h-11 items-center gap-2 text-lg font-extrabold underline decoration-2 underline-offset-8">Open it full screen<ArrowUpRight size={19} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>
          </div>
          <div className="mx-auto w-full max-w-[400px] rounded-[56px] bg-ink p-3 shadow-[0_30px_80px_rgba(27,24,38,.35)]">
            <iframe src="/app" title="Calfit app on sample data" className="block aspect-[390/800] max-h-[78svh] w-full rounded-[44px] bg-app" />
          </div>
        </div>
      </section>
    </PageShell>
  )
}
