import { Bell, ChevronDown, MessageCircle, Plus, Search, SlidersHorizontal, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import { Avatar } from './art'
import { Mark } from './logo'

// Screens drawn after the CALFIT app (calfit-code/src). People and numbers are fictional demo data.
export type ScreenName = 'home' | 'circle' | 'aura' | 'community' | 'scan'

const PLATES = [[7, 10.5, 10, 3, 1], [4.7, 4.8, 4, 14.4, 1.7], [15.3, 4.8, 4, 14.4, 1.7], [0.9, 7.7, 3, 8.6, 1.4], [20.1, 7.7, 3, 8.6, 1.4]]
/** The app's streak mark: a small dumbbell beside every streak number. */
export const Db = ({ size = 16, color = '#6a48dd', glow }: { size?: number; color?: string; glow?: boolean }) => (
  <svg width={size} height={size} viewBox="-4 -4 32 32" aria-hidden="true" className="shrink-0">
    <g transform="rotate(-32 12 12)">
      {glow && PLATES.map(([x, y, w, h, r], i) => <rect key={'g' + i} x={x} y={y} width={w} height={h} rx={r} fill="none" stroke="#9b7ff5" strokeOpacity=".3" strokeWidth="6" />)}
      {PLATES.map(([x, y, w, h, r], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={r} fill={color} />)}
    </g>
  </svg>
)

const Head = ({ children }: { children: ReactNode }) => <div className="flex h-9 shrink-0 items-center gap-1.5">{children}</div>
const Title = ({ t }: { t: string }) => <p className="flex flex-1 items-center gap-1 text-[19px] font-extrabold tracking-tight">{t}<ChevronDown size={15} className="text-mute" /></p>
const Seg = ({ items, on = 0 }: { items: string[]; on?: number }) => (
  <div className="grid shrink-0 rounded-full bg-page p-[2px]" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>{items.map((x, i) => <span key={x} className={`rounded-full py-1 text-center text-[10.5px] font-bold ${i === on ? 'bg-app shadow-sm' : 'text-mute'}`}>{x}</span>)}</div>
)
const Week = ({ done = 5, today = 5 }: { done?: number; today?: number }) => (
  <div className="flex justify-between">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
    <div key={i} className="flex flex-col items-center gap-1">
      <span className={`grid size-[20px] place-items-center rounded-full ${i < done ? 'bg-lav' : 'bg-white/10'} ${i === today && i >= done ? 'ring-2 ring-lav' : ''}`}>{i < done && <svg viewBox="0 0 24 24" className="size-3"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#1b1826" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
      <span className={`text-[9px] ${i === today ? 'font-bold text-white' : 'text-[#a9a2bc]'}`}>{d}</span>
    </div>))}
  </div>
)

/** The ink card at the top of home: your streak and this week. */
export const StreakCard = ({ days = 12, line = '3 are in', done = 5, checkedIn = false }: { days?: number; line?: string; done?: number; checkedIn?: boolean }) => (
  <div className="relative shrink-0 overflow-hidden rounded-[22px] bg-ink p-3.5 text-[#fbf9f5]">
    <span className="absolute -right-8 -top-8 opacity-[.06]"><Mark size={130} color="#fff" dot="#fff" /></span>
    <div className="flex items-center gap-2">
      <b className="text-[38px] font-extrabold leading-none tabular-nums">{days}</b><Db size={24} color="#8f6bff" glow />
      <div className="min-w-0 flex-1 leading-tight"><p className="whitespace-nowrap text-[14px] font-bold">day streak</p><p className="truncate text-[10.5px] text-[#a9a2bc]">{checkedIn ? 'Done for today' : line}</p></div>
      {!checkedIn && <span className="rounded-full bg-lav px-2.5 py-1 text-[10.5px] font-bold text-ink">Check in</span>}
    </div>
    <div className="mt-3"><Week done={checkedIn ? done + 1 : done} /></div>
  </div>
)

const Ring = ({ id, name, part = 1, fresh }: { id: string; name: string; part?: number; fresh?: boolean }) => (
  <div className="flex w-[50px] shrink-0 flex-col items-center gap-1">
    <span className="relative grid size-[50px] place-items-center">
      <Avatar id={id} size={40} />
      <svg viewBox="0 0 50 50" className="absolute inset-0 -rotate-90"><circle cx="25" cy="25" r="23" fill="none" stroke="#ece7ef" strokeWidth="2.5" /><circle cx="25" cy="25" r="23" fill="none" stroke={fresh ? '#b7a0fb' : '#6b6678'} strokeOpacity={fresh ? 1 : 0.45} strokeWidth="2.5" strokeLinecap="round" strokeDasharray={`${144.5 * part} 145`} /></svg>
      {fresh && <span className="absolute right-0.5 top-0.5 size-2.5 rounded-full border-2 border-app bg-ink" />}
    </span>
    <span className="text-[10px]">{name}</span>
  </div>
)

/** The record plate the app draws for a new best. */
export const Plate = ({ kg = '100', lift = 'DEADLIFT', size = 150 }: { kg?: string; lift?: string; size?: number }) => (
  <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label={`${kg} kilograms, ${lift.toLowerCase()}`}>
    <defs><radialGradient id="plate-g" cx="36%" cy="26%" r="90%"><stop offset="0" stopColor="#443c5c" /><stop offset=".55" stopColor="#211d2e" /><stop offset="1" stopColor="#14121c" /></radialGradient><path id="plate-a" d="M35.5 100a64.5 64.5 0 0 1 129 0" /></defs>
    <circle cx="100" cy="106" r="86" fill="#8f74e3" fillOpacity=".35" /><circle cx="100" cy="100" r="87" fill="url(#plate-g)" />
    {[84, 79.5, 57, 53].map((r, i) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#fff" strokeOpacity={i % 2 ? 0.05 : 0.16} />)}
    <text fontSize="12.5" fontWeight="800" fill="#fff" letterSpacing="2.2" textAnchor="middle"><textPath href="#plate-a" startOffset="50%">{lift}</textPath></text>
    <text x="100" y="112" fontSize="46" fontWeight="800" fill="#fff" textAnchor="middle" letterSpacing="-1.5">{kg}</text>
    <text x="100" y="134" fontSize="13" fontWeight="700" fill="#b7a0fb" textAnchor="middle">kg</text>
  </svg>
)

const Post = ({ id, name, ago, children, text }: { id: string; name: string; ago: string; children?: ReactNode; text?: string }) => (
  <div className="shrink-0">
    <div className="flex items-center gap-2"><Avatar id={id} size={28} /><p className="text-[12px] font-bold leading-tight">{name}<span className="block text-[10px] font-medium text-mute">{ago}</span></p></div>
    {children && <div className="mt-2 grid h-[150px] place-items-center rounded-[18px] bg-pale">{children}</div>}
    {text && <p className="mt-1.5 text-[11.5px] leading-snug">{text}</p>}
  </div>
)

/** Your circle: the ring fills as each homie checks in. `inToday` people are in. */
export const CircleScreen = ({ inToday = 3, streak = 9 }: { inToday?: number; streak?: number }) => {
  const people = ['alex', 'priya', 'marcus', 'jo', 'diego'], n = people.length, len = 2 * Math.PI * 78, full = inToday >= n
  const waiting = ['Priya', 'Marcus', 'Jo', 'Diego'].slice(Math.max(0, inToday - 1))
  return <>
    <Head><p className="flex-1 text-[19px] font-extrabold tracking-tight">Your circle</p><Plus size={19} /></Head>
    <div className="relative mx-auto mt-3 size-[208px] shrink-0">
      <svg viewBox="0 0 208 208" className="absolute inset-0 -rotate-90"><circle cx="104" cy="104" r="78" fill="none" stroke="#f0ebf8" strokeWidth="14" /><circle cx="104" cy="104" r="64" fill="none" stroke="#6b6678" strokeOpacity=".35" strokeWidth="3" strokeDasharray="1 6" /><circle cx="104" cy="104" r="78" fill="none" stroke="#b7a0fb" strokeWidth="14" strokeLinecap="round" strokeDasharray={`${(len * inToday) / n} ${len}`} className="transition-[stroke-dasharray] duration-700" /></svg>
      {people.map((p, i) => { const a = (i * 2 * Math.PI) / n, x = Math.round(104 + 78 * Math.sin(a)), y = Math.round(104 - 78 * Math.cos(a)), here = i < inToday
        return <span key={p} className={`absolute -ml-[17px] -mt-[17px] rounded-full border-[2.5px] bg-app transition-[border-color,opacity,scale] duration-500 ${here ? 'scale-100 border-app' : 'scale-90 border-line opacity-45 grayscale'}`} style={{ left: x, top: y }}><Avatar id={p} size={30} /></span> })}
      <div className="absolute inset-0 grid place-items-center text-center"><div><span className="flex justify-center"><Db size={28} /></span><b className="block text-[44px] font-extrabold leading-none tabular-nums">{full ? streak + 1 : streak}</b><span className="text-[11px] font-bold text-mute">homie streak</span></div></div>
    </div>
    <div className="mt-3 text-center"><p className="text-[19px] font-bold">{full ? 'Circle complete' : `${inToday} of ${n} in today`}</p><p className="mt-0.5 text-[11px] text-mute">{full ? 'Everyone checked in. +1 homie streak' : `Waiting for ${waiting.join(', ').replace(/, ([^,]*)$/, ' and $1')}. Tap to poke`}</p></div>
    <span className="mx-auto mt-auto mb-1 rounded-full bg-lav px-8 py-2.5 text-[12px] font-bold">{full ? 'Share your circle' : 'Log workout'}</span>
  </>
}

const BOARD = [['maya', 'Maya', 21], ['priya', 'Priya', 15], ['alex', 'You', 13], ['marcus', 'Marcus', 9], ['jo', 'Jo', 6]] as const

export const SCREENS: Record<ScreenName, ReactNode> = {
  home: <>
    <Head><Mark size={22} dot="#b7a0fb" /><p className="flex-1 text-[19px] font-extrabold tracking-tight">calfit</p><MessageCircle size={18} /></Head>
    <div className="-mx-3 flex shrink-0 gap-2.5 overflow-hidden px-3 py-1">
      <Ring id="alex" name="You" /><div className="flex w-[50px] shrink-0 flex-col items-center gap-1"><span className="grid size-[50px] place-items-center rounded-full bg-page text-acc"><Users size={19} /></span><span className="text-[10px]">Invite</span></div>
      <Ring id="priya" name="Priya" fresh /><Ring id="marcus" name="Marcus" part={0.6} fresh /><Ring id="jo" name="Jo" part={0.8} />
    </div>
    <StreakCard />
    <Post id="priya" name="Priya" ago="2 h"><Plate size={128} /></Post>
  </>,
  circle: <CircleScreen />,
  aura: <>
    <Head><Title t="Streak" /><SlidersHorizontal size={17} /></Head>
    <Seg items={['My gym', 'My city', 'Friends']} />
    <div className="mt-2 grid shrink-0 grid-cols-3 items-end gap-1.5">{[1, 0, 2].map((n) => { const [id, name, v] = BOARD[n]; return (
      <div key={id} className="flex flex-col items-center"><span className="relative z-10 -mb-2.5"><Avatar id={id} size={n ? 32 : 40} /></span>
        <div className={`flex w-full flex-col items-center rounded-[16px] pt-3 ${n ? 'bg-page' : 'bg-lav'}`} style={{ height: [86, 72, 64][n] }}><span className="text-[10.5px]">{name}</span><b className="flex items-center gap-0.5 text-[17px] font-extrabold leading-tight">{v}<Db size={13} color={n ? '#6a48dd' : '#1b1826'} /></b><span className="text-[9px] text-mute">{['1st', '2nd', '3rd'][n]}</span></div>
      </div>) })}</div>
    <div className="shrink-0 rounded-[20px] bg-ink p-3 text-[#fbf9f5]"><div className="flex items-center gap-2"><b className="text-[26px] font-extrabold leading-none">3<sup className="text-[12px]">rd</sup></b><div className="flex-1 leading-tight"><p className="text-[11.5px] font-bold">2 days behind Priya</p><p className="text-[10px] text-[#a9a2bc]">Current streak</p></div><Avatar id="priya" size={26} /></div><div className="mt-2 h-1 overflow-hidden rounded-full bg-white/15"><div className="h-full w-[90%] rounded-full bg-lav" /></div></div>
    {BOARD.slice(3).map(([id, name, v], i) => <div key={id} className="flex shrink-0 items-center gap-2 px-1"><b className="w-3 text-[11px] text-mute">{i + 4}</b><Avatar id={id} size={28} /><span className="flex-1 text-[12px] font-bold">{name}</span><b className="flex items-center gap-0.5 text-[12px]">{v}<Db size={12} /></b></div>)}
  </>,
  community: <>
    <Head><Title t="Northside Strength" /><Search size={17} /><Bell size={17} /></Head>
    <p className="flex shrink-0 items-center gap-1.5 text-[10.5px] text-mute"><span className="flex -space-x-1.5">{['priya', 'jo', 'diego'].map((x) => <Avatar key={x} id={x} size={18} ring />)}</span><b className="text-ink">3 mutuals</b>, 86 members</p>
    <Seg items={['Community', 'Challenges', 'Members']} />
    <div className="shrink-0 rounded-[16px] bg-page p-2.5"><p className="text-[9.5px] text-mute">Posted by Northside Strength, 1 h</p><p className="text-[11.5px] font-bold leading-snug">New squat rack is in. Who breaks it in first?</p></div>
    {[['jo', 'Is it crowded right now?'], ['diego', 'Two racks free'], ['marcus', 'Anyone training legs at 7?']].map(([id, x]) => <div key={id} className="flex shrink-0 items-end gap-1.5"><Avatar id={id} size={24} /><span className="rounded-[16px] bg-page px-2.5 py-1.5 text-[11px]">{x}</span></div>)}
    <span className="ml-auto shrink-0 rounded-[16px] bg-lav px-2.5 py-1.5 text-[11px]">Me. Spot me on squats?</span>
  </>,
  scan: <>
    <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
      <div className="relative grid size-[176px] place-items-center rounded-[32px] bg-page">
        <svg viewBox="0 0 140 140" className="size-[128px]"><path d="M10 38V22a12 12 0 0 1 12-12h16M102 10h16a12 12 0 0 1 12 12v16M130 102v16a12 12 0 0 1-12 12h-16M38 130H22a12 12 0 0 1-12-12v-16" fill="none" stroke="#1b1826" strokeWidth="3.5" strokeLinecap="round" /></svg>
        <span className="absolute inset-x-10 top-1/2 h-1 rounded-full bg-lav" />
      </div>
      <div><p className="text-[21px] font-bold leading-tight">Scan to check in</p><p className="mx-auto mt-1 max-w-[20ch] text-[11.5px] text-mute">Point at the code, or tap your phone on the gym tag</p></div>
    </div>
  </>,
}

const TAB: Record<ScreenName, number> = { home: 0, community: 1, circle: 2, scan: 2, aura: 3 }
const ICONS = [
  ['Home', 'M4 10.6L10.9 4.7a1.7 1.7 0 0 1 2.2 0L20 10.6V18.4a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 18.4z'],
  ['Community', 'M9 11.5a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4zM2.3 20c.4-4 2.9-6 6.7-6s6.3 2 6.7 6zM15.8 4.3a3.7 3.7 0 0 1 0 7M18 14.4c2.3.8 3.6 2.7 3.9 5.6'],
  ['Aura', 'M4.9 12.5h1.6a1.4 1.4 0 0 1 1.4 1.4v6.3H3.5v-6.3a1.4 1.4 0 0 1 1.4-1.4zM11.2 4h1.6a1.4 1.4 0 0 1 1.4 1.4v14.8H9.8V5.4A1.4 1.4 0 0 1 11.2 4zM17.5 8.8h1.6a1.4 1.4 0 0 1 1.4 1.4v10h-4.4v-10a1.4 1.4 0 0 1 1.4-1.4z'],
  ['You', 'M12 11.7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.3 20.5c.5-4.4 3.4-6.5 7.7-6.5s7.2 2.1 7.7 6.5z'],
] as const

/** The app's bottom bar: four tabs and the centre button, whose ring shows how much of your circle is in. */
export const Dock = ({ screen, circle = 0.6 }: { screen: ScreenName; circle?: number }) => {
  const on = TAB[screen], len = 2 * Math.PI * 21
  return (
    <div className="relative mx-1 mb-2.5 mt-2 h-[46px] shrink-0">
      <svg viewBox="0 0 248 46" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true"><path fill="#1b1826" d="M23 0H96C105 0 106.5 4 109.5 9.5 113.3 18.5 118 25 124 25s10.7-6.5 14.5-15.5C141.5 4 143 0 152 0h73a23 23 0 0 1 0 46H23A23 23 0 0 1 23 0z" /></svg>
      <div className="relative flex h-full items-center">{ICONS.map(([t, d], i) => (
        <span key={t} className={`flex flex-1 flex-col items-center ${i === 2 ? 'ml-[72px]' : ''}`}>
          <svg viewBox="0 0 24 24" className={`size-[18px] transition-transform duration-300 ${i === on ? '-translate-y-1' : ''}`}><path d={d} fill={i === on ? '#b7a0fb' : 'none'} stroke={i === on ? '#b7a0fb' : '#a9a2bc'} strokeWidth="1.8" strokeLinejoin="round" /></svg>
          {i === on && <span className="text-[8.5px] font-bold leading-none text-[#fbf9f5]">{t}</span>}
        </span>
      ))}</div>
      <span className="absolute left-1/2 top-[-22px] grid size-[46px] -translate-x-1/2 place-items-center">
        <span className="grid size-[38px] place-items-center rounded-full bg-lav"><Mark size={21} color="#1b1826" dot="#fff" /></span>
        <svg viewBox="0 0 46 46" className="absolute inset-0 -rotate-90"><circle cx="23" cy="23" r="21" fill="none" stroke="#ece7ef" strokeWidth="2.5" /><circle cx="23" cy="23" r="21" fill="none" stroke="#b7a0fb" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={`${len * circle} ${len}`} /></svg>
      </span>
    </div>
  )
}

/** An app screen with its bottom bar, without the phone around it. */
export const AppBody = ({ screen, children }: { screen: ScreenName; children?: ReactNode }) => (
  <div className="flex h-full flex-col bg-app px-3 pt-11 text-ink">
    <div className="relative flex min-h-0 flex-1 flex-col">{children ?? <div className="flex h-full flex-col gap-2.5 overflow-hidden">{SCREENS[screen]}</div>}</div>
    {screen !== 'scan' && <Dock screen={screen} />}
  </div>
)

/** Phone body, 280 x 580. The screen inside is 262 x 562. */
export const PhoneFrame = ({ label, children }: { label: string; children: ReactNode }) => (
  <div role="img" aria-label={label} className="relative h-[580px] w-[280px] shrink-0 rounded-[46px] bg-ink p-[9px] text-left leading-normal text-ink shadow-2xl">
    <div className="absolute left-1/2 top-[17px] z-10 h-6 w-20 -translate-x-1/2 rounded-full bg-ink" />
    <div className="relative h-full overflow-hidden rounded-[38px]">{children}</div>
  </div>
)

const LABEL: Record<ScreenName, string> = { home: 'home screen: stories, your 12-day streak and a friend’s new record', circle: 'your circle: 3 of 5 homies in today, 9-day homie streak', aura: 'Aura board: streaks at your gym, you are 3rd', community: 'your gym’s community chat', scan: 'scanner: scan the gym code or tap the gym tag to check in' }
export const Phone = ({ screen, children }: { screen: ScreenName; children?: ReactNode }) => (
  <PhoneFrame label={`Calfit ${LABEL[screen]}`}><AppBody screen={screen}>{children}</AppBody></PhoneFrame>
)
