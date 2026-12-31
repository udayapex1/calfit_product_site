import { Mail } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Headline } from '@/components/headline'
import { PageShell } from '@/components/page-shell'
import { LinkBtn } from '@/components/ui'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Delete your account', description: 'How to delete your CALFIT account and data, what is deleted at once and what is kept without your name.' }

const STEPS = ['Open Profile.', 'Tap the settings icon.', 'Tap Delete account.']
const GONE = ['Your profile, photo, phone number and email', 'Your posts, comments, hypes, cheers and stories', 'Your messages, your Homies chat and your private chats', 'Your workouts, lifts and records', 'Your follows, blocks, circles, streaks together, pokes and challenges', 'Your notifications, settings and signed-in devices']
const H2 = 'display text-[clamp(2rem,3.6vw,3.25rem)]'

// Store listings link here. It must stay in step with section 12 of src/content/privacy.md.
export default function DeleteAccount() {
  return (
    <PageShell bg="bg-page">
      <section className="bg-page pb-20 pt-14 lg:pb-28 lg:pt-20">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <Headline text="Delete your account" className="text-[clamp(3.25rem,7.5vw,7rem)]" />
            <p className="enter mt-7 max-w-[44ch] text-xl leading-relaxed">You can delete your CALFIT account in the app at any time. Your personal data goes at once.</p>
          </div>
          <div className="enter rounded-[40px] bg-white p-7 sm:p-9">
            <h2 className="text-2xl font-extrabold tracking-tight">In the app</h2>
            <ol className="mt-5 space-y-4">{STEPS.map((s, i) => <li key={s} className="flex items-center gap-4 text-xl font-bold"><span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-lav font-extrabold">{i + 1}</span>{s}</li>)}</ol>
            <h2 className="mt-9 border-t-2 border-line pt-7 text-2xl font-extrabold tracking-tight">Without the app</h2>
            <p className="mt-2 text-lg leading-relaxed">Email {site.email} from the address you sign in with. We delete your account within 30 days.</p>
            <LinkBtn href={`mailto:${site.email}?subject=${encodeURIComponent('Delete my CALFIT account')}`} className="mt-6 w-full"><Mail size={19} />Email the request</LinkBtn>
          </div>
        </div>
      </section>
      <section className="py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className={H2}>Deleted at once</h2>
            <ul className="mt-6 text-lg leading-relaxed">{GONE.map((x) => <li key={x} className="border-t-2 border-line py-3.5">{x}</li>)}</ul>
            <p className="mt-4 text-lg leading-relaxed">Your photos and videos are removed from storage within the hour.</p>
          </div>
          <div>
            <h2 className={H2}>Kept, without your name</h2>
            <p className="mt-6 text-lg leading-relaxed">The fee, payment and attendance records your gym needs for its accounts, without your name, number or email. We also keep a record that you agreed to our Terms and later withdrew, without the address it came from. These can no longer identify you.</p>
            <h2 className={`${H2} mt-14`}>Keep the account, share less</h2>
            <p className="mt-6 text-lg leading-relaxed">You can switch off notifications or WhatsApp reminders, or remove your phone number instead. <Link href="/privacy#your-rights" className="font-bold underline underline-offset-4">See your rights</Link>.</p>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
