import { Plus } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

// Answers follow the app in calfit-code. The privacy policy must say the same before launch.
export type Question = [question: string, answer: ReactNode]
const ITEMS: Question[] = [
  ['Is Calfit free for members?', <>Yes, always. There are no ads and no paid features for members. Gyms pay a subscription. <Link href="/pricing" className="font-bold underline underline-offset-4">See pricing for gyms</Link>.</>],
  ['How do I join my gym?', 'Enter the code from your gym’s front desk. You join your gym’s community straight away.'],
  ['How do I check in?', 'Hold the centre button and scan the code on your gym’s front desk screen, or tap your phone on the gym tag. One check-in a day counts.'],
  ['Does Calfit use my location?', 'Only if you check in by location, and only at that moment, to confirm you are at the gym. We keep your distance from the gym, never where you were. You can scan the gym’s code instead.'],
  ['Who can see my workouts and body weight?', 'Only you. Workouts are private, and your body weight is never shown to anyone. Boards show your strength points, not your weight.'],
  ['What happens to my photos and videos?', 'Photos and videos in stories and chats disappear after 24 hours. You can save your own photos to your phone before then. Videos are never saved.'],
  ['Can I pay my gym fees in the app?', 'No. You pay your gym the way you do now. The app shows your plan, your last payment and when it runs out.'],
  ['Who can use it?', 'Anyone aged 18 or over whose gym uses Calfit.'],
  ['How do I delete my account?', <>In the app, open Profile, tap the settings icon, then Delete account. Your personal data goes at once. <Link href="/delete-account" className="font-bold underline underline-offset-4">Here are the steps</Link>.</>],
]

export const Faq = ({ title = 'Asked at the front desk.', items = ITEMS }: { title?: string; items?: Question[] }) => (
  <section id="faq" className="bg-app py-20 lg:py-32">
    <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <h2 className="display text-[clamp(2.75rem,6vw,5.5rem)]">{title}</h2>
      <div data-land="side" className="border-b-2 border-ink">{items.map(([q, a]) => (
        <details key={q} className="group border-t-2 border-ink">
          <summary className="flex min-h-20 list-none items-center justify-between gap-5 py-5 text-2xl font-extrabold tracking-tight transition-[padding] duration-300 hover:pl-4 group-open:pl-0 [&::-webkit-details-marker]:hidden">{q}<Plus aria-hidden="true" className="shrink-0 transition-transform duration-300 group-open:rotate-45" /></summary>
          <p className="max-w-[60ch] pb-7 text-lg leading-relaxed">{a}</p>
        </details>
      ))}</div>
    </div>
  </section>
)
