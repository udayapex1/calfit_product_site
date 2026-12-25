import { Download } from 'lucide-react'
import type { Metadata } from 'next'
import { Shape, type Kind } from '@/components/art'
import { LogoStage, MarkBuild, Palette } from '@/components/design-bits'
import { Headline } from '@/components/headline'
import { AppIcon, Emblem, Logo } from '@/components/logo'
import { PageShell } from '@/components/page-shell'
import { Phone } from '@/components/phone'
import { Poster, POSTERS } from '@/components/posters'
import { LinkBtn } from '@/components/ui'

export const metadata: Metadata = { title: 'Design', description: 'The Calfit design system: the mark, colour, Urbanist type, soft 3D weights, app screens, posters and motion.' }

const H2 = 'display text-[clamp(2.75rem,6.5vw,6rem)]'
const SHAPES: [Kind, string, number][] = [['ring', 'orange', 210], ['bell', 'slate', 200], ['ball', 'teal', 130], ['dumbbell', 'violet', 230], ['block', 'mauve', 170], ['ring', 'yellow', 130], ['bowl', 'cream', 170]]

export default function Design() {
  return (
    <PageShell bg="bg-lav">
      <section className="overflow-hidden bg-lav pb-20 pt-14 lg:pb-28 lg:pt-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <Headline text="A ring with room for one more." className="text-[clamp(3.25rem,8.5vw,8rem)]" />
            <p className="enter mt-7 max-w-[44ch] text-xl leading-relaxed">The ring is the gym. The dot is the member who completes it. It also happens to be a “c”. Everything else in the system is round, soft and heavy to match.</p>
          </div>
          <MarkBuild />
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="wrap">
          <div className="mb-5"><LogoStage /></div>
          <div data-land className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="grid min-h-64 place-items-center rounded-[36px] bg-white sm:col-span-2"><Logo size={72} /></div>
            <div className="grid min-h-64 place-items-center rounded-[36px] bg-ink"><Emblem size={200} /></div>
            <div className="flex min-h-64 flex-wrap items-center justify-center gap-4 rounded-[36px] bg-page p-6"><AppIcon size={96} /><AppIcon size={96} bg="#1b1826" fg="#ffffff" dot="#b7a0fb" /><AppIcon size={96} bg="#d9ccfd" dot="#1b1826" /></div>
          </div>
          <div className="mb-10 mt-24 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]"><h2 className={H2}>Ink, cream and lavender.</h2><p className="max-w-[42ch] text-xl leading-relaxed">The same colours as the app. Violet is for small accents, and text stays ink on every light colour, so each pairing is easy to read. Select a colour to copy it.</p></div>
          <Palette />
        </div>
      </section>

      <section className="overflow-hidden bg-pale py-20 lg:py-28">
        <div className="wrap">
          <p aria-hidden="true" data-weigh className="display -ml-[0.04em] text-[clamp(5rem,22vw,20rem)]">Urbanist</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <h2 className="text-4xl font-extrabold tracking-tight">One typeface, two jobs.</h2>
            <dl className="space-y-5 text-xl"><div><dt className="font-extrabold">ExtraBold, tight</dt><dd>Headlines, numbers and names.</dd></div><div><dt className="font-medium">Medium, normal spacing</dt><dd>Everything you read in a sentence.</dd></div></dl>
          </div>
        </div>
      </section>

      <section className="bg-app py-20 lg:py-28">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]"><h2 data-title="swing" className={H2}>Weights you could squeeze.</h2><p className="max-w-[42ch] text-xl leading-relaxed">Gym kit redrawn as soft objects with one light source. They are vector drawings, so they stay sharp at any size.</p></div>
          <ul data-land className="flex flex-wrap items-end justify-around gap-8 rounded-[44px] bg-pale px-6 py-14">{SHAPES.map(([k, c, s]) => <li key={k + c} className="transition-transform duration-300 hover:-translate-y-4 max-sm:w-[36%] max-sm:[&>svg]:h-auto max-sm:[&>svg]:w-full"><Shape kind={k} color={c} size={s} /></li>)}</ul>
        </div>
      </section>

      <section className="overflow-hidden bg-page py-20 lg:py-28">
        <div className="wrap"><h2 data-title="roll" className={`${H2} mb-12 max-w-[12ch]`}>Five screens, one habit.</h2></div>
        <div data-land role="group" aria-label="App screens" tabIndex={0} className="flex gap-6 overflow-x-auto overflow-y-hidden px-[clamp(1.25rem,4vw,3rem)] pb-12 [scrollbar-color:#1b1826_transparent] xl:justify-center">{(['home', 'scan', 'circle', 'aura', 'community'] as const).map((s, i) => <div key={s} className={i % 2 ? 'xl:pt-16' : ''}><div data-tilt="14" className="rounded-[46px]"><Phone screen={s} /></div></div>)}</div>
      </section>

      <section className="on-ink bg-ink py-20 text-white lg:py-28">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]"><h2 data-title="drop" className={H2}>Things land. They don’t fade.</h2><div><p className="max-w-[42ch] text-xl leading-relaxed text-white/80">Motion has weight: objects drop, settle and stop. With reduced motion switched on, you get the finished frame.</p><LinkBtn variant="lav" sm href="/film/calfit-film.mp4" download className="mt-5"><Download size={17} />Download the film (MP4)</LinkBtn></div></div>
          <div data-grow><video controls loop preload="none" playsInline poster="/film/poster.jpg" width={1920} height={1080} aria-label="Calfit brand film, 40 seconds, with instrumental music" className="h-auto w-full rounded-[clamp(20px,3vw,44px)]"><source src="/film/calfit-film.mp4" type="video/mp4" /></video></div>
        </div>
      </section>

      <section className="bg-page py-20 lg:py-28">
        <div className="wrap">
          <h2 data-title="swing" className={`${H2} mb-12`}>On the wall.</h2>
          <div data-land className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{POSTERS.map(([name], i) => <div key={name}><div data-tilt="10" className="rounded-[32px]"><Poster i={i} className="rounded-[32px]" /></div></div>)}</div>
        </div>
      </section>
    </PageShell>
  )
}
