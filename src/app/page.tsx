import { ArrowRight, Play, ScanLine, Trophy, Users } from 'lucide-react'
import Link from 'next/link'
import { CircleDemo, PairStreak } from '@/components/app-demos'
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
import { Together } from '@/components/together'
import { Tour } from '@/components/tour'
import { LinkBtn } from '@/components/ui'
import { demo } from '@/lib/site'

const H2 = 'display text-[clamp(2.75rem,7vw,6.25rem)]'

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="relative overflow-hidden bg-page pt-[76px] lg:min-h-[max(92svh,700px)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -right-[10vw] -top-[20vh] size-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/.75),transparent)]" />
            <svg viewBox="0 0 100 100" className="absolute left-[44%] top-[6%] size-[min(70vw,100vh)] max-lg:left-[20%] max-lg:top-[40%]"><path d="M78.3 46.5A32 32 0 1 1 53.5 21.2" transform="rotate(4 50 52)" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="15" strokeLinecap="round" /></svg>
          </div>
          <div className="wrap relative grid items-center gap-10 py-[clamp(2.5rem,7vh,5rem)] lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="enter text-sm font-extrabold uppercase tracking-[0.14em] text-acc">Calfit · the social gym app</p>
              <h1 className="display enter mt-4 text-[clamp(2.75rem,min(5.4vw,9.5vh),5.25rem)] leading-[1]">Check in at your gym. Keep the streak with your friends.</h1>
              <p style={{ '--n': 1 } as React.CSSProperties} className="enter mt-6 max-w-[44ch] text-xl leading-snug lg:text-2xl">Calfit is an app for members of gyms that use it. Scan in at the front desk, train with your circle and see where you rank in your gym.</p>
              <ul style={{ '--n': 2 } as React.CSSProperties} className="enter mt-7 flex flex-wrap gap-2.5 text-[15px] font-bold">
                <li className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5"><ScanLine size={18} className="text-acc" />Scan or tap to check in</li>
                <li className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5"><Users size={18} className="text-acc" />A streak with your circle</li>
                <li className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5"><Trophy size={18} className="text-acc" />Your gym&apos;s leaderboards</li>
              </ul>
              <div style={{ '--n': 3 } as React.CSSProperties} className="enter mt-8 flex w-fit flex-wrap gap-3"><LinkBtn href={demo()}>Try the demo<ArrowRight size={19} /></LinkBtn><LinkBtn variant="light" href="#film"><Play size={17} fill="currentColor" />Watch the film</LinkBtn></div>
            </div>
            <div className="enter-phone hidden justify-center lg:flex"><Phone screen="home" /></div>
          </div>
        </section>

        <section id="film" aria-label="Brand film" className="bg-app py-16 lg:py-24">
          <div className="wrap max-w-[84rem]"><FilmPlayer /></div>
        </section>

        <Tour />
        <HomeWidgets />
        <Together />

        <section className="bg-app py-20 lg:py-32">
          <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
            <Rise>
              <h2 className={H2}>The streak nobody wants to break.</h2>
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

        <section className="bg-pale">
          <div className="overflow-hidden pb-14 pt-20 lg:pt-24">
          <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${H2} max-w-[14ch]`}>Looks like a gym you’d want to join.</h2>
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
