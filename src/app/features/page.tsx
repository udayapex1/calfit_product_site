import { ArrowRight, Check } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Feature, FriendDemo, LogDemo, ProfileDemo, RankDemo, RecordChart, ShareCardDemo, SwitchDemo, VerifyStepsDemo } from '@/components/app-features'
import { Closing } from '@/components/closing'
import { Headline } from '@/components/headline'
import { PageShell } from '@/components/page-shell'
import { Ribbon } from '@/components/ribbon'
import { ClientList, HourBars } from '@/components/roles'
import { LinkBtn } from '@/components/ui'
import { Booking, Challenges, Chat, CheckIn, Controls, FeedPost, Formula, SetLogger, Strength, TrainerOfMonth } from '@/components/widgets'
import { demo } from '@/lib/site'

export const metadata: Metadata = { title: 'Features', description: 'Workout logging, community, challenges, trainer tools and a gym dashboard. Try each Calfit feature right on the page.' }

const GROUPS = [['new', 'New', 'bg-mint'], ['train', 'Train', 'bg-sky'], ['belong', 'Belong', 'bg-sun'], ['compete', 'Compete', 'bg-lav'], ['run', 'Run a gym', 'bg-ink text-white'], ['control', 'Stay in control', 'bg-lemon']] as const

const PRIVACY = ['Sharing check-ins with friends is off until you turn it on', 'Your workouts and total weight lifted are never shown to others', 'Your phone number is never shown to people who find you in search', 'Block or report anyone', 'Following and the feed are only for people aged 18 and over']

function Group({ id, title, text, href, cta, children }: { id: (typeof GROUPS)[number][0]; title: string; text: string; href: string; cta: string; children: ReactNode }) {
  const tone = GROUPS.find((g) => g[0] === id)![2], arrive = { new: 'weigh', train: 'drop', belong: 'swing', compete: 'roll', run: 'lines', control: 'lines' }[id], dark = id === 'run'
  return (
    <section id={id} className={`py-20 lg:py-28 ${tone} ${dark ? 'on-ink' : ''}`}>
      <div className="wrap">
        <div className="mb-12 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <h2 data-title={arrive} className="display max-w-[13ch] text-[clamp(2.75rem,6.5vw,6rem)]">{title}</h2>
          <div><p className="max-w-[44ch] text-xl leading-relaxed">{text}</p><LinkBtn sm variant={dark ? 'lemon' : 'ink'} href={href} className="mt-5">{cta}<ArrowRight size={17} /></LinkBtn></div>
        </div>
        <div data-land className="space-y-5 text-ink">{children}</div>
      </div>
    </section>
  )
}

export default function Features() {
  return (
    <PageShell bg="bg-page">
      <section className="bg-page pb-16 pt-16 lg:pb-24 lg:pt-24">
        <div className="wrap">
          <Headline text="Don’t read the features. Press them." className="max-w-[12ch] text-[clamp(3.25rem,9vw,8.5rem)]" />
          <p className="enter mt-7 max-w-[46ch] text-xl leading-relaxed">Everything below works. Tick sets, book a class, message Priya, finish a challenge.</p>
          <nav aria-label="Feature groups" className="mt-9 flex flex-wrap gap-2">{GROUPS.map(([id, label, tone], i) => <a key={id} data-magnet href={`#${id}`} style={{ '--n': i + 1 } as React.CSSProperties} className={`enter flex min-h-12 items-center rounded-full px-6 text-lg font-bold transition-[translate] duration-200 ${tone}`}>{label}</a>)}</nav>
        </div>
      </section>
      <Group id="new" title="Train together. See yourself get stronger." text="Log your workouts, keep your personal records, climb your gym’s leaderboard and cheer on your friends, all in Calfit." href="/#download" cta="Get the app">
        <Feature wide name="Personal records" title="Know your best. Then beat it." text="Your heaviest set becomes your record automatically. See each time you improved and by how much, and share your record as a picture." points={['Records for 12 lifts, including bench press, squat, deadlift and overhead press', 'Progress chart for each lift', 'Ready-made share card in five colours']}><div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"><RecordChart /><ShareCardDemo /></div></Feature>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Feature name="Gym leaderboard" title="See where you stand." text="Compare your best lifts with others in your gym, one exercise at a time. Show all lifts, or only the verified ones."><RankDemo /></Feature>
          <Feature name="Verified lifts" title="Proof that you lifted it." text="Ask your gym to confirm a record. When the owner or a trainer approves it, your lift gets a verified mark."><VerifyStepsDemo /></Feature>
          <Feature name="Friends and activity feed" title="Your gym friends, in one place." text="Find people at your gym, follow them and see their new records and badges. Like, comment or send a cheer when someone needs a push." points={['Friend suggestions from your gym', 'One feed for people you follow, one for your gym']}><FriendDemo /></Feature>
          <Feature name="Photo posts and profiles" title="Share the work, not just the numbers." text="Post a photo or a few words about your training, and add a profile photo. Your profile brings together your streak, badges and records."><ProfileDemo /></Feature>
          <Feature name="Notifications that matter" title="Hear about it, even when the app is closed." text="Get a pop-up for new followers, comments, friends’ records, gym notices, fees and your streak. Friends’ news stays silent from 10 pm to 8 am." points={['Separate switches for friends, gym, fees, and streak and badges', 'Likes on a post are grouped, so your phone doesn’t keep buzzing']}><SwitchDemo kind="phone" /></Feature>
          <Feature name="Email updates" title="Important things reach your inbox too." text="Fee reminders, payment receipts, membership approval and pinned gym notices arrive by email." points={['New followers come in one email a day at most', 'Every email has a link to stop them']}><SwitchDemo kind="email" /></Feature>
        </div>
        <Feature wide name="Workout log" title="Every set counts." text="Write down your exercises, sets, weight and reps. Calfit adds up what you lifted and shows your progress week by week." points={['Choose a listed exercise or add your own', 'Total weight lifted per week, in a simple chart', 'Full workout history']}><LogDemo /></Feature>
        <Feature wide name="Privacy" title="You decide who sees what." text="Make your profile private and approve each follower." className="bg-lemon"><ul className="space-y-3">{PRIVACY.map((p) => <li key={p} className="flex gap-3 text-lg font-bold leading-snug"><Check size={22} strokeWidth={3} aria-hidden="true" className="shrink-0" />{p}</li>)}</ul></Feature>
      </Group>
      <Ribbon className="bg-ink text-mint" words={['Show up', 'Stack days', 'Stronger together']} />
      <Group id="train" title="Two taps per set." text="Adjust the weight, tick the box. Push the last set past 80 kg to beat the record." href={demo('/workout')} cta="Log a full workout">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]"><SetLogger /><Strength /></div>
        <Booking />
      </Group>
      <Group id="belong" title="Your gym, between sessions too." text="Posts come from real training, so the feed stays about the work." href={demo('/feed')} cta="Browse the community">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]"><FeedPost /><div className="grid gap-5"><CheckIn /><Chat /></div></div>
      </Group>
      <Group id="compete" title="Win against last month’s you." text="Weekly and club challenges, milestones worth posting, and a score that publishes its own formula." href={demo('/challenges')} cta="Join a challenge">
        <Challenges /><Formula />
      </Group>
      <Group id="run" title="Coaching and club, one view." text="Trainers assign plans and follow progress. Owners see busy hours, arrivals and engagement." href={demo('/gym')} cta="Open the gym dashboard">
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="rounded-[36px] bg-white p-6 sm:p-8"><h3 className="mb-5 text-2xl font-extrabold tracking-tight">Plan adherence</h3><ClientList /></section>
          <TrainerOfMonth />
        </div>
        <section className="rounded-[36px] bg-white p-6 sm:p-8"><h3 className="mb-5 text-2xl font-extrabold tracking-tight">Check-ins by hour</h3><HourBars peak="bg-sun" /></section>
      </Group>
      <section id="control" className="bg-lemon py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div><h2 className="display max-w-[10ch] text-[clamp(2.75rem,6.5vw,6rem)]">Seen only as much as you like.</h2><p className="mt-6 max-w-[42ch] text-xl leading-relaxed">Four switches in Settings decide who finds you and what reaches you.</p><Link href="/privacy" className="mt-6 inline-flex min-h-11 items-center gap-2 text-lg font-extrabold underline decoration-2 underline-offset-8">Read the privacy policy<ArrowRight size={18} /></Link></div>
          <Controls />
        </div>
      </section>
      <Closing more={false} />
    </PageShell>
  )
}
