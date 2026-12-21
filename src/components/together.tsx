import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { FriendDemo, LogDemo, RankDemo, RecordChart, ShareCardDemo, SwitchDemo } from './app-features'
import { LinkBtn } from './ui'

const Card = ({ title, className = '', children }: { title: string; className?: string; children: ReactNode }) => (
  <article data-tilt="3" className={`flex flex-col gap-7 rounded-[40px] bg-white p-5 sm:p-8 ${className}`}><h3 className="text-[1.75rem] font-extrabold leading-[1.08] tracking-tight">{title}</h3><div className="mt-auto">{children}</div></article>
)

/** Home page summary of training and friends. The full list is on the features page. */
export const Together = () => (
  <section id="together" className="bg-sky py-20 lg:py-32">
    <div className="wrap">
      <div className="mb-12 grid items-end gap-6 lg:grid-cols-[1.5fr_1fr]">
        <h2 data-title="weigh" className="display text-[clamp(2.75rem,7vw,6.25rem)]">Train together. See yourself get stronger.</h2>
        <p className="max-w-[44ch] text-xl leading-relaxed">Log your workouts, keep your personal records, climb your gym’s leaderboard and cheer on your friends, all in Calfit.</p>
      </div>
      <div data-land className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        <Card className="lg:col-span-2" title="Log every workout and see your weekly progress."><LogDemo /></Card>
        <Card className="md:col-span-2 md:row-start-1 lg:col-span-4 lg:row-auto" title="Keep personal records, verified by your gym."><div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-2"><RecordChart /><ShareCardDemo /></div></Card>
        <Card className="lg:col-span-2" title="See where you rank in your gym."><RankDemo /></Card>
        <Card className="lg:col-span-2" title="Follow friends, share photos and cheer each other on."><FriendDemo /></Card>
        <Card className="lg:col-span-2" title="Get notified about what matters, and switch off the rest."><SwitchDemo kind="phone" /></Card>
      </div>
      <div className="mt-10"><LinkBtn href="/features#new">See how they work<ArrowRight size={19} /></LinkBtn></div>
    </div>
  </section>
)
