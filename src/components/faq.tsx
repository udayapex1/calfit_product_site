import { Plus } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

// Every answer restates the privacy policy or terms. Update them together.
const ITEMS: [string, ReactNode][] = [
  ['Does Calfit track my location?', 'No. Your phone’s location is read once, when you check in, to confirm you are near the gym. We keep the distance, not where you were, and nothing runs in the background.'],
  ['How do I sign in?', 'With your Google account. We receive your name, email address and a Google account ID, never your password.'],
  ['Can I pay my gym fees in the app?', 'No. You pay your gym the way you do now. The gym records the payment, and you can see it in the app.'],
  ['What can my gym see?', 'The owner and trainers see your name, check-ins, fees and plans at their gym. They cannot see what you do at other gyms.'],
  ['Who can use it?', 'Anyone aged 18 or over with a Google account.'],
  ['How do I delete my account?', <>Send us one email from the address you sign in with. <Link href="/delete-account" className="font-bold underline underline-offset-4">Here are the steps</Link>.</>],
]

export const Faq = () => (
  <section id="faq" className="bg-app py-20 lg:py-32">
    <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <h2 className="display text-[clamp(2.75rem,6vw,5.5rem)]">Asked at the front desk.</h2>
      <div data-land="side" className="border-b-2 border-ink">{ITEMS.map(([q, a]) => (
        <details key={q} className="group border-t-2 border-ink">
          <summary className="flex min-h-20 list-none items-center justify-between gap-5 py-5 text-2xl font-extrabold tracking-tight transition-[padding] duration-300 hover:pl-4 group-open:pl-0 [&::-webkit-details-marker]:hidden">{q}<Plus aria-hidden="true" className="shrink-0 transition-transform duration-300 group-open:rotate-45" /></summary>
          <p className="max-w-[60ch] pb-7 text-lg leading-relaxed">{a}</p>
        </details>
      ))}</div>
    </div>
  </section>
)
