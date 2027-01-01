import { ArrowRight, Check, X } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { VerifyQueueDemo } from '@/components/app-features'
import { Shape } from '@/components/art'
import { GymAction } from '@/components/gym-action'
import { FeeBook, QrCheckIn } from '@/components/gym-widgets'
import { Headline } from '@/components/headline'
import { Rise } from '@/components/motion'
import { PageShell } from '@/components/page-shell'
import { PriceCards } from '@/components/price-cards'
import { Ribbon } from '@/components/ribbon'
import { LinkBtn } from '@/components/ui'
import { price } from '@/lib/site'

export const metadata: Metadata = { title: 'For gyms', description: 'QR check-in, a fee book, member import and trainer plans. Calfit helps gyms run their day without the paper register.' }

const H2 = 'display text-[clamp(2.75rem,6.5vw,6rem)]'
const STEPS = [
  ['Import your list', 'Bring in the names and phone numbers you already have.', 'bg-lav'],
  ['Add your trainers', 'Choose who gets access. They share workout and diet plans with members.', 'bg-pale'],
  ['Put up the code and the tag', 'Members enter your gym code, then scan the desk screen or tap the tag at the door.', 'bg-pale'],
] as const
const BACK = [
  ['Verify lifts', 'Approve or decline members’ records in the app, so the leaderboard means something.'],
  ['Closed days keep streaks safe', 'Mark the days you’re closed. Nobody’s streak breaks because the doors were locked.'],
  ['Your gym’s community', 'Every member joins it. Post to everyone, and choose whether members can chat.'],
  ['Notices that get read', 'Post a notice to everyone or to one member. It waits for them in the app.'],
] as const
const SEES = ['Names of your members', 'Check-ins at your gym', 'Fees and payments you record', 'Plans your trainers share']
const NOT = ['What members do at other gyms', 'Where members are', 'Their body weight']

export default function Gyms() {
  return (
    <PageShell bg="bg-pale">
      <section data-depth-root className="relative overflow-hidden bg-pale pb-32 pt-14 lg:pt-10">
        <div aria-hidden="true" className="absolute -right-16 top-8 max-lg:hidden"><div className="enter-phone"><div data-depth="-60"><div data-spin="50"><Shape kind="dumbbell" color="slate" size={520} rotate={-24} /></div></div></div></div>
        <div aria-hidden="true" className="absolute bottom-10 right-[26rem] max-lg:hidden"><div className="enter-phone"><div data-depth="110"><Shape kind="ring" color="yellow" size={170} /></div></div></div>
        <div className="wrap relative">
          <Headline text="Put the paper register away." className="max-w-[9ch] text-[clamp(3.25rem,min(9vw,12.5svh),8.5rem)]" />
          <p className="enter mt-7 max-w-[40ch] text-xl leading-relaxed">Check-ins, fees, members, notices and trainer plans, with an app your members actually open every day.</p>
          <div style={{ '--n': 1 } as React.CSSProperties} className="enter mt-9 flex flex-wrap gap-3"><GymAction /><LinkBtn variant="light" href="#fees">See how it works</LinkBtn></div>
          <p style={{ '--n': 2 } as React.CSSProperties} className="enter mt-6 text-lg font-bold">Free for {price.trial}, then {price.month} per gym per month. <Link href="/pricing" className="underline underline-offset-4">See pricing</Link></p>
        </div>
      </section>

      <section id="fees" className="bg-app py-20 lg:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <h2 className={H2}>Know who hasn’t paid.</h2>
            <p className="mt-6 max-w-[42ch] text-xl leading-relaxed">Record each payment when you receive it. Members see their own fees, so there is less to argue about at the desk. Try it: mark someone paid.</p>
            <p className="mt-5 max-w-[42ch] text-lg text-mute">Members’ money still goes straight to you. Calfit keeps the record and does not take payments from your members.</p>
          </div>
          <FeeBook />
        </div>
      </section>

      <section className="overflow-hidden bg-lav py-20 lg:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <QrCheckIn />
          <div className="max-lg:order-first">
            <h2 data-title="roll" className={H2}>One scan, or one tap.</h2>
            <p className="mt-6 max-w-[42ch] text-xl leading-relaxed">The code on your desk screen changes every 30 seconds, and the tag at the door signs every tap. A photo of the code or a copied link gets nobody in from the sofa.</p>
          </div>
        </div>
      </section>

      <section className="bg-pale py-20 lg:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <h2 data-title="swing" className={H2}>A gym your members want to come back to.</h2>
            <ul data-land="side" className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">{BACK.map(([t, d]) => <li key={t}><h3 className="text-2xl font-extrabold tracking-tight">{t}</h3><p className="mt-1 text-lg leading-relaxed">{d}</p></li>)}</ul>
          </div>
          <VerifyQueueDemo />
        </div>
      </section>

      <section className="bg-app py-20 lg:py-28">
        <div className="wrap">
          <h2 data-title="drop" className={`${H2} mb-12 max-w-[12ch]`}>Set up from the list you have.</h2>
          <ol className="grid gap-5 lg:grid-cols-3">{STEPS.map(([t, d, c], i) => <li key={t}><Rise delay={i * 0.08} className="h-full"><div data-tilt="8" className={`flex h-full min-h-72 flex-col justify-between rounded-[40px] p-8 ${c}`}><span aria-hidden="true" className="display text-8xl">{i + 1}</span><div><h3 className="text-3xl font-extrabold tracking-tight">{t}</h3><p className="mt-2 text-lg leading-relaxed">{d}</p></div></div></Rise></li>)}</ol>
          <p className="mt-6 max-w-[60ch] text-mute">Only add people who are, or want to be, members or staff of your gym.</p>
        </div>
      </section>

      <section className="bg-page py-20 lg:py-28">
        <div className="wrap">
          <h2 className={`${H2} mb-12 max-w-[13ch]`}>Members trust it because it has limits.</h2>
          <div data-land className="grid gap-5 lg:grid-cols-2">
            <div data-tilt="5" className="rounded-[40px] bg-white p-8 sm:p-10"><h3 className="text-2xl font-extrabold">Your gym sees</h3><ul className="mt-5 space-y-4 text-xl">{SEES.map((x) => <li key={x} className="flex items-center gap-4"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-pale"><Check size={19} strokeWidth={3} aria-hidden="true" /></span>{x}</li>)}</ul></div>
            <div data-tilt="5" className="rounded-[40px] bg-ink p-8 text-white sm:p-10"><h3 className="text-2xl font-extrabold">Your gym never sees</h3><ul className="mt-5 space-y-4 text-xl">{NOT.map((x) => <li key={x} className="flex items-center gap-4"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15"><X size={19} strokeWidth={3} aria-hidden="true" /></span>{x}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-pale py-20 lg:py-28">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
            <h2 className={`${H2} max-w-[12ch]`}>One price for the whole gym.</h2>
            <p className="max-w-[44ch] text-xl leading-relaxed">Everything is included, and the price stays the same however many members or trainers you have.</p>
          </div>
          <PriceCards />
          <Link href="/pricing" className="mt-8 inline-flex min-h-11 items-center gap-2 text-lg font-extrabold underline decoration-2 underline-offset-8">What’s included, and how paying works<ArrowRight size={18} /></Link>
        </div>
      </section>

      <Ribbon className="bg-ink text-pale" words={['Stronger together', 'Train with your gym, not beside it']} />
      <section className="bg-lav py-24 text-center lg:py-32">
        <div className="wrap"><h2 data-title="weigh" className="display mx-auto max-w-[12ch] text-[clamp(3.25rem,8vw,7.5rem)]">Open tomorrow without the register.</h2><div className="mt-10 flex justify-center"><GymAction /></div></div>
      </section>
    </PageShell>
  )
}
