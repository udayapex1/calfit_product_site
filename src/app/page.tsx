import { ArrowRight, Play } from 'lucide-react'
import Link from 'next/link'
import { Closing } from '@/components/closing'
import { Download } from '@/components/download'
import { Faq } from '@/components/faq'
import { FilmPlayer } from '@/components/film-player'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { HomeWidgets } from '@/components/home-widgets'
import { Rise } from '@/components/motion'
import { Phone } from '@/components/phone'
import { PosterStrip } from '@/components/posters'
import { Roles } from '@/components/roles'
import { ScoreLab } from '@/components/score-lab'
import { Together } from '@/components/together'
import { Tour } from '@/components/tour'
import { LinkBtn } from '@/components/ui'
import { Weights } from '@/components/weights'
import { demo } from '@/lib/site'

const H2 = 'display text-[clamp(2.75rem,7vw,6.25rem)]'

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="relative overflow-hidden bg-page pt-[76px] lg:h-[max(100svh,760px)]">
          <Weights />
          <div className="wrap pointer-events-none relative h-full">
            <div className="pt-[clamp(2.5rem,7vh,6rem)] max-lg:pb-[200px]">
              <h1 className="display text-[clamp(3.6rem,min(10.2vw,17vh),9.5rem)] lg:leading-[0.9]">Fitness hits<br />different<br />together.</h1>
              <p className="mt-6 max-w-[34ch] text-xl leading-snug lg:text-2xl">The social training app for the gym you already go to.</p>
              <div className="pointer-events-auto mt-7 flex w-fit flex-wrap gap-3"><LinkBtn href={demo()}>Try the demo<ArrowRight size={19} /></LinkBtn><LinkBtn variant="light" href="#film"><Play size={17} fill="currentColor" />Watch the film</LinkBtn></div>
            </div>
            <div data-solid className="absolute -bottom-24 right-[clamp(1.25rem,6vw,7rem)] hidden lg:block"><Phone screen="dashboard" /></div>
          </div>
        </section>

        <section id="film" aria-label="Brand film" className="bg-app py-16 lg:py-24">
          <div className="wrap max-w-[84rem]"><FilmPlayer /></div>
        </section>

        <Tour />
        <HomeWidgets />
        <Together />

        <section className="bg-page py-20 lg:py-32">
          <div className="wrap">
            <Rise className="mb-12 grid items-end gap-6 lg:grid-cols-[1.5fr_1fr]">
              <h2 className={H2}>Turning up is worth 25 points. Not 100.</h2>
              <p className="max-w-[44ch] text-xl leading-relaxed">The scoring formula is public. Move the sliders, or pick a type of member, and see where you would land this week.</p>
            </Rise>
            <ScoreLab />
          </div>
        </section>

        <section className="py-20 lg:py-32">
          <div className="wrap">
            <h2 className={`${H2} mb-12 max-w-[13ch]`}>One app, both sides of the front desk.</h2>
            <Roles />
          </div>
        </section>

        <section className="overflow-hidden bg-mint pb-20 pt-20 lg:pt-28">
          <div className="wrap mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${H2} max-w-[12ch]`}>Looks like a gym you’d want to join.</h2>
            <Link href="/design" className="flex min-h-11 items-center gap-2 text-xl font-extrabold underline decoration-2 underline-offset-8 hover:decoration-4">See the design system<ArrowRight size={20} /></Link>
          </div>
          <PosterStrip />
        </section>
        <Download />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
