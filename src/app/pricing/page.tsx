import { ArrowRight, Mail, MessageCircle } from 'lucide-react'
import type { Metadata } from 'next'
import { Faq, type Question } from '@/components/faq'
import { GymAction } from '@/components/gym-action'
import { Headline } from '@/components/headline'
import { PageShell } from '@/components/page-shell'
import { PriceCards } from '@/components/price-cards'
import { LinkBtn } from '@/components/ui'
import { payContact, price, site } from '@/lib/site'

export const metadata: Metadata = { title: 'Pricing for gyms', description: `Calfit is free for members. Gyms get ${price.trial} free, then pay ${price.month} per gym per month or ${price.year} per gym per year, with every feature included.` }

const H2 = 'display text-[clamp(2.75rem,6.5vw,6rem)]'
const PAY = 'Calfit subscription for my gym'
const PayAction = () => payContact.whatsapp
  ? <LinkBtn variant="lav" href={`https://wa.me/${payContact.whatsapp}?text=${encodeURIComponent(PAY)}`}><MessageCircle size={19} />Message us to pay</LinkBtn>
  : <LinkBtn variant="lav" href={`mailto:${payContact.email || site.email}?subject=${encodeURIComponent(PAY)}`}><Mail size={19} />Email us to pay</LinkBtn>

// WhatsApp fee reminders are not live yet, so they are not listed here.
const INCLUDED = [
  ['Owner app and dashboard', 'Run the gym from your phone, or on a big screen in your browser.'],
  ['Members', 'Add members, import the list you have and approve requests to join.'],
  ['Attendance', 'A QR check-in screen for your gym, attendance for each day, and the members who stopped coming.'],
  ['Fees', 'Membership plans, overdue fees, and every payment recorded: cash, UPI, card or bank.'],
  ['Fee reminders', 'Sent to members as app notifications.'],
  ['Trainers', 'Invite trainers by email, assign members to them and set up trainer groups.'],
  ['Workout and diet plans', 'Templates your trainers assign to members.'],
  ['Notices and community', 'Notices to all members, posts as your gym and a community chat.'],
  ['Lift verification', 'Verify members’ lifts for your gym’s leaderboard.'],
] as const

// TODO [FILL IN: refund and cancellation policy]. Once it is decided, add it here as a question.
const QUESTIONS: Question[] = [
  ['Is Calfit free for members?', 'Yes, always. Members get the full social app with no ads and no paid features. Only gyms pay.'],
  ['How much does it cost for gym owners?', `${price.month} per gym per month, after a free trial of ${price.trial}. Every feature is included.`],
  ['How long is the free trial, and do I need a card to start?', `The trial is ${price.trial}, starting the day you create your gym. You don’t need a card or any payment details to start.`],
  ['What happens when my trial ends and I haven’t paid?', 'Your gym becomes read-only. You and your trainers can still see everything, but nothing can be changed, and members can’t check in. Nothing is deleted. When you pay, your gym unlocks right away.'],
  ['Will I lose my data if my plan ends?', 'No, nothing is deleted. When a paid month or year ends, your gym keeps working for 7 more days. After that it is read-only until your next payment, and then everything is there as you left it.'],
  ['Does the price depend on how many members I have?', 'No. The price is per gym. It stays the same however many members or trainers you have.'],
  ['I run more than one gym. How is that billed?', `Each gym has its own subscription. One owner can run up to ${price.maxGyms} gyms.`],
  ['How do I pay?', 'For now, you pay Calfit directly by UPI or bank transfer. Contact us, and we activate your gym the same day you pay. Online payment in the owner dashboard, with UPI AutoPay and cards, is coming soon.'],
  ['What if I pay before my trial ends?', 'Your paid time starts when the trial ends, so you don’t lose any free days. It’s the same if you pay early later on: the new period starts when the current one ends.'],
  ['Is there a yearly plan?', `Yes. It’s ${price.year} per gym per year, which is about 2 months free compared with paying monthly.`],
]

export default function Pricing() {
  return (
    <PageShell bg="bg-pale">
      <section className="bg-pale pb-20 pt-14 lg:pb-28 lg:pt-20">
        <div className="wrap">
          <Headline text="One gym. One price." className="max-w-[9ch] text-[clamp(3.25rem,9vw,8.5rem)]" />
          <p className="enter mt-7 max-w-[44ch] text-xl leading-relaxed">Try everything free for {price.trial}. After that it’s {price.month} per gym per month, however many members you have. Members never pay.</p>
          <div style={{ '--n': 1 } as React.CSSProperties} className="enter mt-9 flex flex-wrap gap-3"><GymAction /><LinkBtn variant="light" href="#faq">Read the questions</LinkBtn></div>
          <h2 className="sr-only">Prices</h2>
          <div className="mt-16 lg:mt-20"><PriceCards /></div>
        </div>
      </section>

      <section id="included" className="bg-page py-20 lg:py-28">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
            <h2 className={`${H2} max-w-[10ch]`}>All of it, for every gym.</h2>
            <p className="max-w-[44ch] text-xl leading-relaxed">There are no feature tiers. Your gym gets everything below, and your members get the full social app for free.</p>
          </div>
          <ul data-land className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{INCLUDED.map(([t, d]) => <li key={t} className="border-t-2 border-ink pb-9 pt-5"><h3 className="text-2xl font-extrabold tracking-tight">{t}</h3><p className="mt-1 text-lg leading-relaxed">{d}</p></li>)}</ul>
          <LinkBtn href="/gyms" variant="light" className="mt-4">See how it works<ArrowRight size={19} /></LinkBtn>
        </div>
      </section>

      <section id="pay" className="on-ink bg-ink py-20 text-white lg:py-28">
        <div className="wrap grid items-end gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <h2 className={`${H2} max-w-[11ch]`}>Pay us by UPI or bank transfer.</h2>
          <div>
            <p className="max-w-[44ch] text-xl leading-relaxed text-white/80">Write to us when you’re ready to pay, and we activate your gym the same day. Paying online in the owner dashboard is coming soon.</p>
            <div className="mt-8"><PayAction /></div>
          </div>
        </div>
      </section>

      <Faq title="Asked by gym owners." items={QUESTIONS} />

      <section className="bg-lav py-24 text-center lg:py-32">
        <div className="wrap"><h2 className="display mx-auto max-w-[12ch] text-[clamp(3.25rem,8vw,7.5rem)]">Your first {price.trial} are free.</h2><div className="mt-10 flex justify-center"><GymAction /></div></div>
      </section>
    </PageShell>
  )
}
