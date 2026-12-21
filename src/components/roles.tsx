import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { demo } from '@/lib/site'
import { byId } from '@/lib/data'
import { Avatar } from './art'
import { Rise } from './motion'
import { LinkBtn, Meter } from './ui'

export const CLIENTS = [['priya', 96, '+11% squat'], ['alex', 87, '+6% bench'], ['marcus', 74, '+4% deadlift'], ['diego', 66, '+9% row']] as const
export const HOURS = [['6a', 22], ['8a', 34], ['10a', 18], ['12p', 27], ['2p', 14], ['4p', 31], ['6p', 58], ['8p', 39], ['10p', 9]] as const

export const ClientList = () => (
  <ul className="space-y-5">{CLIENTS.map(([id, v, gain]) => (
    <li key={id} className="flex items-center gap-4"><Avatar id={id} size={48} /><div className="min-w-0 flex-1"><p className="mb-1.5 flex justify-between gap-2 font-bold"><span>{byId(id).name}</span><span>{v}%</span></p><Meter value={v} label={`${byId(id).name}, plan adherence`} /></div><span className="w-28 rounded-full bg-mint px-3 py-1.5 text-center text-sm font-bold max-sm:hidden">{gain}</span></li>
  ))}</ul>
)
export const HourBars = ({ bar = 'bg-lav', peak = 'bg-lemon' }: { bar?: string; peak?: string }) => (
  <div role="img" aria-label="Check-ins by hour. The peak is 58 at 6 pm, the quietest is 9 at 10 pm." className="grid h-56 grid-cols-9 items-end gap-1.5 sm:gap-3">
    {HOURS.map(([h, v]) => <div key={h} className="flex h-full flex-col justify-end gap-2 text-center text-sm font-bold"><span className="tabular-nums">{v}</span><div className={`rounded-2xl ${v === 58 ? peak : bar}`} style={{ height: `${(v / 58) * 66}%` }} /><span className="opacity-75">{h}</span></div>)}
  </div>
)

export const Roles = () => (
  <div data-stack className="space-y-5">
    <div><Rise className="grid items-center gap-10 rounded-[44px] bg-sky p-7 sm:p-12 lg:grid-cols-2">
      <div>
        <h3 className="display text-[clamp(2.25rem,4.5vw,4rem)]">For trainers: see who needs you today.</h3>
        <p className="mt-5 max-w-[44ch] text-xl leading-relaxed">Assign a plan and watch adherence and strength gains per member. The one who went quiet is easy to spot.</p>
        <div className="mt-8"><LinkBtn href={demo('/trainers')}>Open the trainer view<ArrowRight size={19} /></LinkBtn></div>
      </div>
      <div data-tilt="8" className="rounded-[36px] bg-white p-6 sm:p-8"><p className="mb-5 text-xl font-extrabold">Plan adherence</p><ClientList /></div>
    </Rise></div>
    <div><Rise className="on-ink grid items-center gap-10 rounded-[44px] bg-ink p-7 text-white sm:p-12 lg:grid-cols-2">
      <div className="lg:order-2">
        <h3 className="display text-[clamp(2.25rem,4.5vw,4rem)]">For gyms: a floor you can read.</h3>
        <p className="mt-5 max-w-[44ch] text-xl leading-relaxed text-white/80">Check-ins by the hour, who is in right now and which club challenge is pulling people back.</p>
        <div className="mt-8"><LinkBtn variant="lemon" href={demo('/gym')}>Open the gym dashboard<ArrowRight size={19} /></LinkBtn><Link href="/gyms" className="mt-5 flex min-h-11 w-fit items-center font-extrabold underline decoration-2 underline-offset-8">Fees, check-in and setup for gyms</Link></div>
      </div>
      <div data-tilt="8" className="rounded-[36px] bg-white/8 p-6 sm:p-8"><p className="mb-5 text-xl font-extrabold">Check-ins by hour</p><HourBars /></div>
    </Rise></div>
  </div>
)
