import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Headline } from '@/components/headline'
import { PageShell } from '@/components/page-shell'
import { LinkBtn } from '@/components/ui'

export const metadata: Metadata = { title: 'Delete your account', description: 'How to delete your CALFIT account and data, what is removed and what may be kept.' }

const STEPS = ['Open the request link below. It leads to the email link in our Privacy Policy.', 'Send it from the email address you sign in with. That is how we know it is you.', 'We reply within 30 days.']

// Store listings link here. It must stay in step with sections 5 to 7 of the privacy policy.
export default function DeleteAccount() {
  return (
    <PageShell bg="bg-page">
      <section className="bg-page pb-20 pt-14 lg:pb-28 lg:pt-20">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <Headline text="Delete your account" className="text-[clamp(3.25rem,7.5vw,7rem)]" />
            <p className="enter mt-7 max-w-[44ch] text-xl leading-relaxed">You can ask Callora to delete your CALFIT account and data at any time. It takes one email.</p>
          </div>
          <div className="enter rounded-[40px] bg-white p-7 sm:p-9">
            <ol className="space-y-5">{STEPS.map((s, i) => <li key={s} className="flex gap-4 text-lg leading-relaxed"><span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-lav text-lg font-extrabold">{i + 1}</span><span className="pt-1">{s}</span></li>)}</ol>
            <LinkBtn href="/privacy#deleting-your-account" className="mt-8 w-full">Request deletion<ArrowRight size={19} /></LinkBtn>
          </div>
        </div>
      </section>
      <section className="py-20 lg:py-28">
        <div data-land className="wrap grid gap-12 lg:grid-cols-3">
          <div><h2 className="text-3xl font-extrabold tracking-tight">What is removed</h2><p className="mt-4 text-lg leading-relaxed">When your account is deleted, we delete or anonymise your personal data within 30 days. That covers your name, email, date of birth, phone number if you added one, and your gym activity.</p></div>
          <div><h2 className="text-3xl font-extrabold tracking-tight">What may be kept</h2><p className="mt-4 text-lg leading-relaxed">Some records can stay longer where the law requires it, for example payment records, or where we need them to resolve a dispute.</p></div>
          <div><h2 className="text-3xl font-extrabold tracking-tight">Keep the account, share less</h2><p className="mt-4 text-lg leading-relaxed">You can turn off notifications or remove your phone number instead. <Link href="/privacy#your-rights" className="font-bold underline underline-offset-4">See your rights</Link>.</p></div>
        </div>
      </section>
    </PageShell>
  )
}
