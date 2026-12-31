import { CircleDemo, PairStreak } from '@/components/app-demos'
import { Closing } from '@/components/closing'
import { Desk } from '@/components/desk'
import { Download } from '@/components/download'
import { Evening } from '@/components/evening'
import { Faq } from '@/components/faq'
import { FilmPlayer } from '@/components/film-player'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { Hold } from '@/components/hold'
import { HomeWidgets } from '@/components/home-widgets'
import { Together } from '@/components/together'

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hold />
        <Evening />
        <Together />

        <section className="overflow-hidden bg-pale py-20 lg:py-32">
          <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h2 className="display text-[clamp(2.75rem,7vw,6.25rem)]">The streak nobody wants to break.</h2>
              <p className="mt-6 max-w-[42ch] text-xl leading-relaxed">It grows only on days your whole circle checks in. Try it: tap a face to check someone in, then end the day.</p>
              <div className="mt-8 max-w-md"><PairStreak /></div>
            </div>
            <CircleDemo big />
          </div>
        </section>

        <HomeWidgets />
        <Desk />
        <section id="film" aria-label="Brand film" className="bg-app py-16 lg:py-24">
          <div className="wrap max-w-[84rem]"><FilmPlayer /></div>
        </section>
        <Download />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
