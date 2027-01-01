import { ArrowRight, Check } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { AuraDemo, Badges, BestDemo, CameraDemo, ChallengeDemo, CheckInDemo, CircleDemo, CommunityDemo, JoinCard, NotifyDemo, PairStreak, ProgressBars } from '@/components/app-demos'
import { Feature } from '@/components/app-features'
import { Closing } from '@/components/closing'
import { Headline } from '@/components/headline'
import { PageShell } from '@/components/page-shell'
import { Plate } from '@/components/phone'
import { Ribbon } from '@/components/ribbon'
import { LinkBtn } from '@/components/ui'
import { price } from '@/lib/site'

export const metadata: Metadata = { title: 'Features', description: 'Check in with a scan or a tap, keep a streak with your circle, climb the Aura boards, take on challenges and share the moment. Try each Calfit feature on the page.' }

// Every claim here is something the app in calfit-code does. Keep them in step.
const GROUPS = [
  ['check-in', 'Check in', 'bg-page'], ['circle', 'Circle', 'bg-pale'], ['aura', 'Aura', 'bg-lav'], ['train', 'Train', 'bg-app'],
  ['share', 'Share', 'bg-ink text-white'], ['community', 'Community', 'bg-page'], ['control', 'Control', 'bg-lav'],
] as const
type Id = (typeof GROUPS)[number][0]

const PRIVACY = [
  ['Private profile', 'Only people you accept see your posts'], ['City boards', 'Off until you join. Then other gyms see your name, gym and rank'],
  ['Strength board', 'Your body weight is never shown to anyone'], ['Volume board', 'Off until you join. Your gym sees your total'],
  ['Workouts', 'Always private. There is no workout post'], ['Light or dark', 'Pick the look in Settings'],
] as const

function Group({ id, title, text, children }: { id: Id; title: string; text: string; children: ReactNode }) {
  const tone = GROUPS.find((g) => g[0] === id)![2], dark = id === 'share'
  const arrive = { 'check-in': 'weigh', circle: 'roll', aura: 'drop', train: 'swing', share: 'lines', community: 'swing', control: 'lines' }[id]
  return (
    <section id={id} className={`py-20 lg:py-28 ${tone} ${dark ? 'on-ink' : ''}`}>
      <div className="wrap">
        <div className="mb-12 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <h2 data-title={arrive} className="display max-w-[13ch] text-[clamp(2.75rem,6.5vw,6rem)]">{title}</h2>
          <p className="max-w-[44ch] text-xl leading-relaxed">{text}</p>
        </div>
        <div data-land className="space-y-5 text-ink">{children}</div>
      </div>
    </section>
  )
}
const Two = ({ children }: { children: ReactNode }) => <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">{children}</div>
const card = 'bg-app'

export default function Features() {
  return (
    <PageShell bg="bg-page">
      <section className="bg-page pb-16 pt-16 lg:pb-24 lg:pt-24">
        <div className="wrap">
          <Headline text="Don’t read the features. Press them." className="max-w-[12ch] text-[clamp(3.25rem,9vw,8.5rem)]" />
          <p className="enter mt-7 max-w-[46ch] text-xl leading-relaxed">Everything below follows the app’s own rules. Hold to check in, fill your circle, climb a board, beat your best.</p>
          <nav aria-label="Feature groups" className="mt-9 flex flex-wrap gap-2">{GROUPS.map(([id, label, tone], i) => <a key={id} data-magnet href={`#${id}`} style={{ '--n': i + 1 } as React.CSSProperties} className={`enter flex min-h-12 items-center rounded-full px-6 text-lg font-bold transition-[translate] duration-200 ${tone === 'bg-page' || tone === 'bg-app' ? 'bg-white' : tone}`}>{label}</a>)}</nav>
        </div>
      </section>

      <Group id="check-in" title="Hold. Scan. You’re in." text="Every streak, board and challenge in Calfit counts real gym check-ins only. Checking in takes a second.">
        <Feature wide className={card} name="Check-in" title="A scan or a tap." text="Hold the centre button to scan the code on your front desk screen, or tap your phone on the gym tag. It works from any screen, once a day." points={['The code on the desk changes every 30 seconds', 'Tap the gym tag, even with the app closed', 'A second scan that day changes nothing']}><CheckInDemo /></Feature>
        <Two>
          <Feature className={card} name="Your streak" title="Rest days are allowed." text="Your streak counts the days you check in. One missed day a week is a rest day, and days your gym is closed never count against you."><Badges /></Feature>
          <Feature className={card} name="Joining" title="One code, and you’re in." text="Enter the code from your gym’s front desk. You join your gym’s community straight away."><div className="flex justify-center"><JoinCard /></div></Feature>
        </Two>
      </Group>

      <Group id="circle" title="Everyone in. Plus one." text="Your circle is the people you train with. The homie streak only grows on days all of you show up, so nobody wants to be the one who skips.">
        <Feature wide className={card} name="Your circle" title="The ring fills as you arrive." text="Add as many homies as you like. Each check-in fills a little more of the ring. When everyone is in, the homie streak gets +1. If one person misses, it goes back to 0." points={['Tap someone who isn’t in yet to poke them', 'Days the gym is closed are safe', 'Your circle gets one group chat: Homies']}><CircleDemo big /></Feature>
        <Two>
          <Feature className={card} name="Streak together" title="One streak with one friend." text="Invite a friend to keep a streak together. A day counts when you both check in, and the streak sits at the top of your chat."><PairStreak /></Feature>
          <Feature className={card} name="Removing a homie" title="Fair, even when someone leaves." text="Removing someone shows in the Homies chat. If they hadn’t come that day, nobody gets +1 for it, and nobody goes back to 0 either." />
        </Two>
      </Group>

      <Group id="aura" title="Boards where every size can win." text="Aura ranks people by streak, strength, volume or check-ins: at your gym, in your city or among your friends.">
        <Two>
          <Feature className={card} name="Aura boards" title="See who’s just ahead." text="Pick a board and a group. Your card shows your place and exactly how far behind the next person you are." points={['Strength is adjusted for body weight, from verified lifts only', 'Compare with everyone, or only your weight class', 'This week, this month or all time']}><AuraDemo /></Feature>
          <Feature className={card} name="Challenges" title="Set the goal. Pick your rivals." text="Race to a number of check-ins, or for the strongest lift, over 7, 14 or 30 days. Open it to your friends, your gym or your city, or take on one person." points={['A check-in goal always leaves one rest day a week', 'Strength challenges use body-weight-adjusted points']}><ChallengeDemo /></Feature>
        </Two>
      </Group>

      <Ribbon className="bg-ink text-lav" words={['Show up', 'Stack days', 'Stronger together']} />

      <Group id="train" title="Every set counts. Only you see them." text="Log squat, bench press and deadlift sets in seconds. Your workouts stay private. Your new bests don’t have to.">
        <Two>
          <Feature className="bg-white" name="Workout log" title="Beat your best, get a plate." text="Add sets with big plus and minus buttons. Lift more than your best, and Calfit draws you a record plate to share to your feed and story."><BestDemo /></Feature>
          <div className="grid gap-5">
            <Feature className="bg-white" name="Progress" title="Week by week." text="Total weight lifted each week, and how each lift has grown."><ProgressBars /></Feature>
            <Feature className="bg-white" name="Records" title="Verified by your gym." text="Your best squat, bench press and deadlift sit on your profile. Your gym verifies them, so the strength board means something."><div className="flex justify-center"><Plate kg="110" lift="SQUAT" size={170} /></div></Feature>
          </div>
        </Two>
        <Two>
          <Feature className="bg-white" name="Your plan" title="From your trainer." text="Your trainer sends a workout and meal plan. Open it and start the workout in one tap." />
          <Feature className="bg-white" name="Membership" title="Paid until, at a glance." text="See your plan, your last payment and when it runs out. You still renew at the front desk." />
        </Two>
      </Group>

      <Group id="share" title="Share the moment. Gone in 24 hours." text="After you check in, hold the centre button to open the camera. Photos and videos in stories and chats disappear after a day.">
        <Feature wide className={card} name="Camera and stories" title="Tap for a photo. Hold for a video." text="Videos are up to 15 seconds. Send them to your story, your Homies, Instagram or Snapchat. Photos can also go to one friend, and you can save your own." points={['Records and streaks turn into posts that draw themselves', 'Hype and comment on your friends’ posts', 'Workouts and body weight are never posted']}><CameraDemo /></Feature>
      </Group>

      <Group id="community" title="Your gym, between sessions." text="Every gym has its community, and your gym’s posts land in your home feed. Join other groups, like a morning club, too.">
        <Two>
          <Feature className="bg-white" name="Communities" title="Ask who’s in. Find a spotter." text="Chat with your gym when the admin lets members chat. See your mutuals, and which members are in today."><CommunityDemo /></Feature>
          <div className="grid gap-5">
            <Feature className="bg-white" name="Notices" title="Only from people who should send them." text="Notices come from your gym’s owner and trainers, and from the Calfit team. Closed on Sunday? Your streak is safe, and you’ll know." />
            <Feature className="bg-white" name="Inbox" title="Messages and activity." text="Chat one to one, see who hyped your record, and who just got to the gym. Find people by name, username or gym." />
          </div>
        </Two>
      </Group>

      <section id="control" className="bg-lav py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 data-title="lines" className="display max-w-[10ch] text-[clamp(2.75rem,6.5vw,6rem)]">Seen only as much as you like.</h2>
            <p className="mt-6 max-w-[42ch] text-xl leading-relaxed">Choose who can notify you, and switch boards on or off in Settings.</p>
            <ul className="mt-8 space-y-4">{PRIVACY.map(([t, sub]) => <li key={t} className="flex gap-3"><span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-ink text-white"><Check size={15} strokeWidth={3} aria-hidden="true" /></span><span className="text-lg leading-snug"><b>{t}.</b> {sub}</span></li>)}</ul>
            <Link href="/privacy" className="mt-8 inline-flex min-h-11 items-center gap-2 text-lg font-extrabold underline decoration-2 underline-offset-8">Read the privacy policy<ArrowRight size={18} /></Link>
          </div>
          <div className="self-start rounded-[40px] bg-app p-5 sm:p-8"><NotifyDemo /></div>
        </div>
      </section>

      <section className="on-ink bg-ink py-20 text-white lg:py-24">
        <div className="wrap flex flex-wrap items-end justify-between gap-8">
          <div>
            <h2 className="display max-w-[14ch] text-[clamp(2.5rem,5.5vw,5rem)]">Running a gym? There’s a side for you too.</h2>
            <p className="mt-5 text-xl leading-relaxed text-white/80">Free for {price.trial}, then {price.month} per gym per month. Members never pay.</p>
          </div>
          <div className="flex flex-wrap gap-3"><LinkBtn variant="lav" href="/gyms">See Calfit for gyms<ArrowRight size={19} /></LinkBtn><LinkBtn variant="light" href="/pricing">Pricing</LinkBtn></div>
        </div>
      </section>
      <Closing more={false} />
    </PageShell>
  )
}
