import { ArrowRight, Play } from 'lucide-react'
import Link from 'next/link'
import { CircleDemo, PairStreak } from '@/components/app-demos'
import { Closing } from '@/components/closing'
import { Download } from '@/components/download'
import { Faq } from '@/components/faq'
import { FilmPlayer } from '@/components/film-player'
import { Footer } from '@/components/footer'
import { Headline } from '@/components/headline'
import { Header } from '@/components/header'
import { HomeWidgets } from '@/components/home-widgets'
import { Rise } from '@/components/motion'
import { Phone } from '@/components/phone'
import { PosterStrip } from '@/components/posters'
import { Ribbon } from '@/components/ribbon'
import { Roles } from '@/components/roles'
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
        <section data-depth-root className="relative overflow-hidden bg-page pt-[76px] lg:h-[max(100svh,760px)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div data-depth="120" className="absolute -right-[10vw] -top-[20vh] size-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/.75),transparent)]" />
            <div data-depth="-90" className="absolute -bottom-[35vh] -left-[15vw] size-[60vmax] rounded-full bg-[radial-gradient(closest-side,rgb(255_168_245/.4),transparent)]" />
            <div data-depth="-50" className="absolute left-[38%] top-[4%] size-[min(78vw,115vh)] max-lg:left-[10%] max-lg:top-[30%]"><div data-spin="160"><svg viewBox="0 0 100 100" className="hero-ring size-full"><path pathLength="1" d="M78.3 46.5A32 32 0 1 1 53.5 21.2" transform="rotate(4 50 52)" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="15" strokeLinecap="round" /></svg></div></div>
          </div>
          <Weights />
          <div className="wrap pointer-events-none relative h-full">
            <div data-exit className="pt-[clamp(2.5rem,7vh,6rem)] max-lg:pb-[200px]">
              <Headline text={'Fitness hits\ndifferent\ntogether.'} className="ch-hop text-[clamp(3.6rem,min(10.2vw,17vh),9.5rem)] lg:leading-[0.9]" />
              <p className="enter mt-6 max-w-[34ch] lg:mt-10 text-xl leading-snug lg:text-2xl">The social training app for the gym you already go to.</p>
              <div style={{ '--n': 1.5 } as React.CSSProperties} className="enter pointer-events-auto mt-7 flex w-fit flex-wrap gap-3"><LinkBtn href={demo()}>Try the demo<ArrowRight size={19} /></LinkBtn><LinkBtn variant="light" href="#film"><Play size={17} fill="currentColor" />Watch the film</LinkBtn></div>
            </div>
            <div data-solid className="absolute -bottom-24 right-[clamp(1.25rem,6vw,7rem)] hidden lg:block"><div className="enter-phone"><div data-depth="-34"><Phone screen="home" /></div></div></div>
          </div>
        </section>

        <section id="film" aria-label="Brand film" className="bg-app py-16 lg:py-24">
          <div data-grow className="wrap max-w-[84rem]"><FilmPlayer /></div>
        </section>

        <Tour />
        <HomeWidgets />
        <Together />
        <Ribbon className="bg-ink text-lav" words={['Show up', 'Stack days', 'Stronger together']} />
        <Ribbon back className="bg-lav" words={['Your fitness', 'Your people']} />

        <section className="bg-app py-20 lg:py-32">
          <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
            <Rise>
              <h2 data-title="drop" className={H2}>The streak nobody wants to break.</h2>
              <p className="mt-6 max-w-[42ch] text-xl leading-relaxed">Your homie streak grows only on days your whole circle checks in. Miss one, and it’s back to zero for everyone. Try it: tap a face to check someone in, then end the day.</p>
              <div className="mt-8 max-w-md"><PairStreak /></div>
            </Rise>
            <CircleDemo big />
          </div>
        </section>

        <section className="py-20 lg:py-32">
          <div className="wrap">
            <h2 className={`${H2} mb-12 max-w-[13ch]`}>One app, both sides of the front desk.</h2>
            <Roles />
          </div>
        </section>

        <section data-strip className="bg-pale">
          <div className="strip-view overflow-hidden pb-14 pt-20 lg:pt-24">
          <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 data-title="swing" className={`${H2} max-w-[14ch]`}>Looks like a gym you’d want to join.</h2>
            <Link href="/design" className="group flex min-h-11 items-center gap-2 text-xl font-extrabold"><span className="underline decoration-2 underline-offset-8">See the design system</span><ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-2" /></Link>
          </div>
          <PosterStrip />
          </div>
        </section>
        <Download />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
