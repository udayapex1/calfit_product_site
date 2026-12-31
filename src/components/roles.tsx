import { byId } from '@/lib/data'
import { Avatar } from './art'
import { Meter } from './ui'

export const CLIENTS = [['priya', 96, '+11% squat'], ['alex', 87, '+6% bench'], ['marcus', 74, '+4% deadlift'], ['diego', 66, '+9% row']] as const
export const HOURS = [['6a', 22], ['8a', 34], ['10a', 18], ['12p', 27], ['2p', 14], ['4p', 31], ['6p', 58], ['8p', 39], ['10p', 9]] as const

export const ClientList = () => (
  <ul className="space-y-5">{CLIENTS.map(([id, v, gain]) => (
    <li key={id} className="flex items-center gap-4"><Avatar id={id} size={48} /><div className="min-w-0 flex-1"><p className="mb-1.5 flex justify-between gap-2 font-bold"><span>{byId(id).name}</span><span>{v}%</span></p><Meter value={v} label={`${byId(id).name}, plan adherence`} /></div><span className="w-28 rounded-full bg-pale px-3 py-1.5 text-center text-sm font-bold max-sm:hidden">{gain}</span></li>
  ))}</ul>
)
export const HourBars = ({ bar = 'bg-lav', peak = 'bg-lav' }: { bar?: string; peak?: string }) => (
  <div role="img" aria-label="Check-ins by hour. The peak is 58 at 6 pm, the quietest is 9 at 10 pm." className="grid h-56 grid-cols-9 items-end gap-1.5 sm:gap-3">
    {HOURS.map(([h, v]) => <div key={h} className="flex h-full flex-col justify-end gap-2 text-center text-sm font-bold"><span className="tabular-nums">{v}</span><div className={`rounded-2xl ${v === 58 ? peak : bar}`} style={{ height: `${(v / 58) * 66}%` }} /><span className="opacity-75">{h}</span></div>)}
  </div>
)
