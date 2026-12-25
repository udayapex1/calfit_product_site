'use client'
// Small working versions of CALFIT app features, drawn after calfit-code/src. They follow the rules in its rules.ts.
// People and numbers are fictional demo data. Nothing here is sent anywhere.
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Camera, Check, MessageCircle, Minus, MoreHorizontal, Nfc, Plus } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Avatar } from './art'
import { Mark } from './logo'
import { Db, Plate } from './phone'

const LAND = { type: 'spring', stiffness: 260, damping: 18 } as const
const join = (a: string[]) => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`

export function Seg<V extends string | number>({ items, value, set, label, dark }: { items: readonly (readonly [V, string])[]; value: V; set: (v: V) => void; label: string; dark?: boolean }) {
  return (
    <div role="group" aria-label={label} className={`grid rounded-full p-1 ${dark ? 'bg-white/10' : 'bg-page'}`} style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map(([v, t]) => <button key={String(v)} type="button" aria-pressed={v === value} onClick={() => set(v)} className={`min-h-10 truncate rounded-full px-2 text-sm font-bold transition-colors ${v === value ? (dark ? 'bg-white/20 text-white' : 'bg-app shadow-sm') : dark ? 'text-white/70' : 'text-mute'}`}>{t}</button>)}
    </div>
  )
}
const Btn = ({ children, onClick, kind = 'lav', className = '' }: { children: ReactNode; onClick: () => void; kind?: 'lav' | 'soft' | 'ink'; className?: string }) => (
  <button type="button" onClick={onClick} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold transition active:scale-95 ${{ lav: 'bg-lav text-ink', soft: 'bg-page', ink: 'bg-ink text-white' }[kind]} ${className}`}>{children}</button>
)
const Live = ({ children, className = '' }: { children: ReactNode; className?: string }) => <p role="status" className={className}>{children}</p>

// ------------------------------------------------------------ circle
const HOMIES = [['alex', 'You'], ['priya', 'Priya'], ['marcus', 'Marcus'], ['jo', 'Jo'], ['diego', 'Diego']] as const

/** Tap a face to check that person in. End the day: everyone came, +1. Anyone missed, back to 0. */
export function CircleDemo({ big }: { big?: boolean }) {
  const [inn, setInn] = useState<string[]>(['alex', 'priya'])
  const [streak, setStreak] = useState(9)
  const [note, setNote] = useState('Tap a face to check them in')
  const calm = useReducedMotion()
  const size = big ? 340 : 280, r = size * 0.38, len = 2 * Math.PI * r, full = inn.length === HOMIES.length
  const waiting = HOMIES.filter(([id]) => !inn.includes(id)).map(([, n]) => n)
  const tap = (id: string, name: string) => {
    if (inn.includes(id)) return
    const next = [...inn, id]; setInn(next)
    setNote(next.length === HOMIES.length ? 'Circle complete. End the day for +1' : `${name} is in`)
  }
  const endDay = () => {
    if (full) { setStreak(streak + 1); setNote(`Everyone came. Homie streak ${streak + 1}`) }
    else { setStreak(0); setNote(inn.length ? `${join(waiting)} missed. Back to 0 for everyone` : 'Nobody checked in. Back to 0') }
    setInn([])
  }
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f0ebf8" strokeWidth={size * 0.065} />
          <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#b7a0fb" strokeWidth={size * 0.065} strokeLinecap="round" strokeDasharray={`${len} ${len}`} initial={false} animate={{ strokeDashoffset: len * (1 - inn.length / HOMIES.length) }} transition={{ type: 'spring', stiffness: 60, damping: 16 }} />
        </svg>
        <motion.div className="absolute inset-0" animate={full && !calm ? { rotate: 360 } : { rotate: 0 }} transition={full ? { duration: 1.4, ease: [0.3, 0, 0.2, 1] } : { duration: 0 }}>
          {HOMIES.map(([id, name], i) => {
            const a = (i * 2 * Math.PI) / HOMIES.length, here = inn.includes(id), z = size * 0.16
            return (
              <motion.button key={id} type="button" onClick={() => tap(id, name)} aria-label={here ? `${name}, in today` : `Check in ${name}`} aria-pressed={here}
                className={`absolute rounded-full border-4 bg-app ${here ? 'border-app' : 'border-line'}`} style={{ left: size / 2 + r * Math.sin(a) - z / 2 - 4, top: size / 2 - r * Math.cos(a) - z / 2 - 4 }}
                animate={{ scale: here ? 1 : 0.86 }} whileTap={{ scale: 0.75 }} transition={LAND}>
                <span className={`block rounded-full transition duration-500 ${here ? '' : 'opacity-40 grayscale'}`}><Avatar id={id} size={z} /></span>
              </motion.button>
            )
          })}
        </motion.div>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div><span className="flex justify-center"><Db size={big ? 44 : 36} glow /></span>
            <AnimatePresence mode="popLayout" initial={false}><motion.b key={streak} initial={{ y: -40, scale: 0.6 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40, opacity: 0 }} transition={LAND} className={`block font-extrabold leading-none tabular-nums ${big ? 'text-7xl' : 'text-6xl'}`}>{streak}</motion.b></AnimatePresence>
            <span className="font-bold text-mute">homie streak</span></div>
        </div>
      </div>
      <div className="text-center"><p className="text-2xl font-bold">{full ? 'Circle complete' : `${inn.length} of ${HOMIES.length} in today`}</p><Live className="mt-1 min-h-6 text-mute">{note}</Live></div>
      <Btn kind="ink" onClick={endDay}>End the day</Btn>
    </div>
  )
}

/** A streak with one friend, as it sits at the top of your chat. */
export const PairStreak = () => (
  <div className="flex items-center gap-3 rounded-[24px] bg-page px-5 py-4">
    <span className="flex -space-x-3"><Avatar id="alex" size={40} ring /><Avatar id="priya" size={40} ring /></span>
    <b className="flex items-center gap-1 text-3xl font-extrabold">9<Db size={26} /></b>
    <p className="leading-tight"><b className="block">day streak together</b><span className="text-sm text-mute">Priya is in. Your turn</span></p>
  </div>
)

// ------------------------------------------------------------ check-in
/** Hold the centre button to open the scanner, or tap the gym tag. One check-in a day. */
export function CheckInDemo() {
  const [state, setState] = useState<'idle' | 'holding' | 'scanning' | 'nfc' | 'in' | 'again'>('idle')
  const [day, setDay] = useState(12)
  const hold = useRef<ReturnType<typeof setTimeout>>(undefined)
  const done = day > 12
  useEffect(() => () => clearTimeout(hold.current), [])
  const finish = (how: 'scanning' | 'nfc') => {
    if (done) { setState('again'); return }
    setState(how)
    hold.current = setTimeout(() => { setDay(13); setState('in') }, how === 'nfc' ? 900 : 1600)
  }
  const down = () => { if (state === 'scanning' || state === 'nfc') return; setState('holding'); hold.current = setTimeout(() => finish('scanning'), 450) }
  const up = () => { if (state === 'holding') { clearTimeout(hold.current); setState('idle') } }
  const say = { idle: 'Hold the button to scan, or tap the gym tag', holding: 'Keep holding…', scanning: 'Point at the code on the front desk', nfc: 'Gym tag found', in: `Day ${day}. Hold the button for the camera`, again: 'You’re already in. One check-in a day' }[state]
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative grid h-[250px] w-full max-w-[320px] place-items-center overflow-hidden rounded-[36px] bg-page">
        <AnimatePresence mode="wait">
          {state === 'scanning' ? (
            <motion.div key="scan" initial={{ y: 260 }} animate={{ y: 0 }} exit={{ y: 260 }} transition={LAND} className="absolute inset-0 grid place-items-center bg-ink">
              <svg viewBox="0 0 140 140" className="size-40" aria-hidden="true"><path d="M10 38V22a12 12 0 0 1 12-12h16M102 10h16a12 12 0 0 1 12 12v16M130 102v16a12 12 0 0 1-12 12h-16M38 130H22a12 12 0 0 1-12-12v-16" fill="none" stroke="#fbf9f5" strokeWidth="3.5" strokeLinecap="round" /></svg>
              <motion.span className="absolute inset-x-20 h-1 rounded-full bg-lav" animate={{ y: [-50, 50, -50] }} transition={{ duration: 1.4, repeat: Infinity }} />
            </motion.div>
          ) : (
            <motion.div key="card" initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={LAND} className="flex flex-col items-center gap-2 text-center">
              {state === 'nfc' ? <motion.span initial={{ scale: 0 }} animate={{ scale: [0, 1.3, 1] }} className="grid size-24 place-items-center rounded-full bg-lav"><Nfc size={44} /></motion.span>
                : done ? <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={LAND} className="grid size-24 place-items-center rounded-full bg-lav"><Check size={48} strokeWidth={3} /></motion.span>
                : <span className="flex items-center gap-2"><b className="text-6xl font-extrabold tabular-nums">{day}</b><Db size={40} glow /></span>}
              <span className="font-bold">{done ? `${day} day streak` : 'day streak'}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Live className="min-h-6 text-center font-bold">{say}</Live>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button type="button" aria-label="Centre button. Hold to check in" onPointerDown={down} onPointerUp={up} onPointerLeave={up} onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); finish('scanning') } }} onContextMenu={(e) => e.preventDefault()}
          className="relative grid size-[72px] touch-none select-none place-items-center rounded-full">
          <span className={`grid size-[60px] place-items-center rounded-full bg-lav transition-transform duration-300 ${state === 'holding' ? 'scale-125' : ''}`}><Mark size={32} dot="#fff" /></span>
          <svg viewBox="0 0 72 72" className="absolute inset-0 -rotate-90" aria-hidden="true"><circle cx="36" cy="36" r="33" fill="none" stroke="#ece7ef" strokeWidth="3.5" /><circle cx="36" cy="36" r="33" fill="none" stroke="#6a48dd" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="207.3" strokeDashoffset={state === 'holding' ? 0 : 207.3} className={state === 'holding' ? 'transition-[stroke-dashoffset] duration-[450ms] ease-linear' : ''} /></svg>
        </button>
        <Btn kind="soft" onClick={() => finish('nfc')}><Nfc size={19} />Tap the gym tag</Btn>
        {done && <Btn kind="soft" onClick={() => { setDay(12); setState('idle') }}>Next day</Btn>}
      </div>
    </div>
  )
}

// ------------------------------------------------------------ aura
type Board = 'streak' | 'str' | 'vol' | 'cons'
const BOARDS: [Board, string][] = [['streak', 'Streak'], ['str', 'Strength'], ['vol', 'Volume'], ['cons', 'Check-ins']]
const PEOPLE: Record<string, { name: string; gym: string; v: Record<Board, number> }> = {
  maya: { name: 'Maya', gym: 'Northside Strength', v: { streak: 40, str: 412.6, vol: 21.4, cons: 22 } },
  priya: { name: 'Priya', gym: 'Northside Strength', v: { streak: 31, str: 356.2, vol: 17.1, cons: 21 } },
  alex: { name: 'You', gym: 'Northside Strength', v: { streak: 29, str: 371.8, vol: 15.2, cons: 19 } },
  marcus: { name: 'Marcus', gym: 'Northside Strength', v: { streak: 22, str: 398.4, vol: 24.9, cons: 17 } },
  jo: { name: 'Jo', gym: 'Harbour Fitness Co.', v: { streak: 18, str: 301.5, vol: 9.8, cons: 16 } },
  nina: { name: 'Nina', gym: 'Downtown Athletic', v: { streak: 44, str: 420.1, vol: 18.3, cons: 23 } },
  diego: { name: 'Diego', gym: 'Northside Strength', v: { streak: 6, str: 288.7, vol: 12.6, cons: 9 } },
}
const SCOPE = { gym: ['maya', 'priya', 'alex', 'marcus', 'diego'], city: Object.keys(PEOPLE), friends: ['alex', 'priya', 'jo', 'diego'] }
const ord = (n: number) => n + (['th', 'st', 'nd', 'rd'][n % 10 > 3 || ~~(n / 10) === 1 ? 0 : n % 10])
const unit = (b: Board, n: number) => ({ streak: n === 1 ? 'day' : 'days', str: 'points', vol: 'tonnes', cons: n === 1 ? 'check-in' : 'check-ins' }[b])
const show = (b: Board, n: number) => (b === 'str' ? n.toFixed(1) : b === 'vol' ? `${n} t` : String(n))

/** Aura: four boards, three scopes. The city board needs you to opt in first. */
export function AuraDemo() {
  const [board, setBoard] = useState<Board>('streak')
  const [scope, setScope] = useState<keyof typeof SCOPE>('gym')
  const [city, setCity] = useState(false)
  const rows = SCOPE[scope].filter((id) => scope !== 'city' || city || id !== 'alex').map((id) => ({ id, ...PEOPLE[id], s: PEOPLE[id].v[board] })).sort((a, b) => b.s - a.s)
  const i = rows.findIndex((r) => r.id === 'alex'), me = rows[i], up = i > 0 ? rows[i - 1] : undefined, gap = up && me ? Math.round((up.s - me.s) * 10) / 10 : 0
  return (
    <div className="flex flex-col gap-4">
      <Seg label="Board" items={BOARDS} value={board} set={setBoard} />
      <Seg label="Who" items={[['gym', 'My gym'], ['city', 'My city'], ['friends', 'Friends']] as const} value={scope} set={setScope} />
      {me ? (
        <motion.div layout className="flex items-center gap-4 rounded-[28px] bg-ink p-5 text-white">
          <b className="text-5xl font-extrabold leading-none">{i + 1}<sup className="text-xl">{ord(i + 1).replace(/\d+/, '')}</sup></b>
          <p className="flex-1 leading-tight"><b className="block text-lg">{up ? `${gap} ${unit(board, gap)} behind ${up.name}` : 'Nobody ahead of you'}</b><span className="text-sm text-white/70">{{ streak: 'Current streak', str: 'Squat, adjusted for body weight', vol: 'Total lifted this month', cons: 'Check-ins this month' }[board]}</span></p>
          {up && <Avatar id={up.id} size={40} />}
        </motion.div>
      ) : (
        <div className="rounded-[28px] bg-ink p-5 text-white"><b className="block text-lg">Compete with every gym in your city</b><p className="mt-1 text-sm text-white/70">People at other gyms see your name, gym and rank.</p><Btn className="mt-4" onClick={() => setCity(true)}>Join the city board</Btn></div>
      )}
      <ol className="space-y-1.5">{rows.map((r, n) => (
        <motion.li layout key={r.id} transition={LAND} className={`flex min-h-14 items-center gap-3 rounded-[20px] px-3 ${r.id === 'alex' ? 'bg-page' : ''}`}>
          <b className="w-6 text-center text-mute">{n + 1}</b><Avatar id={r.id} size={38} /><span className="flex-1 leading-tight"><b className="block">{r.name}</b>{scope === 'city' && <span className="text-sm text-mute">{r.gym}</span>}</span>
          <b className="flex items-center gap-1 tabular-nums">{show(board, r.s)}{board === 'streak' && <Db size={16} />}</b>
        </motion.li>
      ))}</ol>
    </div>
  )
}

// ------------------------------------------------------------ challenges
/** Build a challenge. A check-in goal leaves room for one rest day a week. */
export function ChallengeDemo() {
  const [kind, setKind] = useState<'checkins' | 'strength'>('checkins')
  const [days, setDays] = useState<7 | 14 | 30>(14)
  const [want, setWant] = useState(10)
  const [lift, setLift] = useState('Squat')
  const [who, setWho] = useState('gym')
  const max = days - Math.floor(days / 7), goal = Math.min(want, max)
  const title = kind === 'strength' ? `Strongest ${lift.toLowerCase()} in ${days} days` : `${goal} check-ins in ${days} days`
  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-[28px] bg-ink p-6 text-white">
        <div className="flex items-start gap-4"><div className="flex-1"><p className="text-2xl font-extrabold leading-tight">{title}</p><p className="mt-1.5 text-sm text-white/70">{{ friends: 'Friends', gym: 'Northside Strength', city: 'Everyone in your city', rival: 'You and Marcus' }[who]}, {days} days left</p></div>
          <span className="relative grid size-16 shrink-0 place-items-center"><svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90"><circle cx="32" cy="32" r="27" fill="none" stroke="#ffffff1f" strokeWidth="6" /><circle cx="32" cy="32" r="27" fill="none" stroke="#b7a0fb" strokeWidth="6" strokeLinecap="round" strokeDasharray="170 170" /></svg><b className="text-xl">{days}</b></span></div>
        <div className="mt-4 flex items-center justify-between"><span className="flex -space-x-2">{(who === 'rival' ? ['alex', 'marcus'] : ['alex', 'maya', 'priya', 'jo']).map((x) => <Avatar key={x} id={x} size={32} ring />)}</span><span className="rounded-full bg-lav px-4 py-1.5 text-sm font-bold text-ink">{who === 'rival' ? 'Challenge Marcus' : 'Start challenge'}</span></div>
      </div>
      <Seg label="Compete on" items={[['checkins', 'Check-ins'], ['strength', 'Strength']] as const} value={kind} set={setKind} />
      {kind === 'checkins' ? (
        <div className="flex items-center justify-between rounded-full bg-page p-1.5">
          <button type="button" aria-label="Fewer check-ins" onClick={() => setWant(Math.max(1, goal - 1))} className="grid size-11 place-items-center rounded-full bg-app"><Minus size={20} /></button>
          <span className="text-lg font-bold"><b className="text-2xl tabular-nums">{goal}</b> check-ins{goal === max && <span className="ml-2 text-sm font-medium text-mute">most for {days} days</span>}</span>
          <button type="button" aria-label="More check-ins" onClick={() => setWant(Math.min(max, goal + 1))} className="grid size-11 place-items-center rounded-full bg-app"><Plus size={20} /></button>
        </div>
      ) : <Seg label="Lift" items={[['Squat', 'Squat'], ['Bench press', 'Bench'], ['Deadlift', 'Deadlift']] as const} value={lift} set={setLift} />}
      <Seg label="Length" items={[[7, '7 days'], [14, '14 days'], [30, '30 days']] as const} value={days} set={setDays} />
      <Seg label="Who can join" items={[['friends', 'Friends'], ['gym', 'My gym'], ['city', 'My city'], ['rival', 'One rival']] as const} value={who} set={setWho} />
    </div>
  )
}

// ------------------------------------------------------------ camera and stories
/** Tap for a photo, hold for a video of up to 15 seconds. Then pick where it goes. */
export function CameraDemo() {
  const [shot, setShot] = useState<'' | 'photo' | 'video'>('')
  const [sec, setSec] = useState(-1)
  const [sent, setSent] = useState('')
  const t = useRef<ReturnType<typeof setTimeout>>(undefined), tick = useRef<ReturnType<typeof setInterval>>(undefined)
  useEffect(() => () => { clearTimeout(t.current); clearInterval(tick.current) }, [])
  const stop = (kind: 'photo' | 'video') => { clearTimeout(t.current); clearInterval(tick.current); setSec(-1); setShot(kind) }
  const down = () => { if (shot) return; t.current = setTimeout(() => { setSec(0); tick.current = setInterval(() => setSec((s) => { if (s >= 14) { stop('video'); return -1 } return s + 1 }), 1000) }, 300) }
  const up = () => { if (shot) return; if (sec >= 0) stop('video'); else { clearTimeout(t.current); stop('photo') } }
  const send = (to: string) => setSent(to)
  const video = shot === 'video'
  const targets: [string, ReactNode][] = [['Story', <span key="s" className="size-6 rounded-full border-[3px] border-white" />], ...(video ? [] : [['Chats', <MessageCircle key="c" size={22} />] as [string, ReactNode]]), ['Homies', <span key="h" className="flex -space-x-2"><Avatar id="priya" size={22} /><Avatar id="jo" size={22} /></span>], ['Instagram', <svg key="i" viewBox="0 0 24 24" className="size-[22px]" aria-hidden="true"><path d="M8 3.5h8A4.5 4.5 0 0 1 20.5 8v8a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 16V8A4.5 4.5 0 0 1 8 3.5zM12 15.8a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6zM17 7h.01" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>], ['More', <MoreHorizontal key="m" size={22} />]]
  return (
    <div className="mx-auto w-full max-w-[340px]">
      <div className="relative flex aspect-[9/14] flex-col overflow-hidden rounded-[36px] bg-ink text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,#443c5c,#1b1826_70%)]" />
        {shot && <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_40%,#b7a0fb,#6a48dd_55%,#1b1826)]"><span className="text-center"><Camera size={44} className="mx-auto opacity-80" /><b className="mt-2 block text-xl">{video ? 'Your video' : 'Your photo'}</b></span></div>}
        <div className="relative flex items-center justify-between p-4">{sec >= 0 ? <b role="timer" className="mx-auto tabular-nums">0:{String(sec).padStart(2, '0')}</b> : shot ? <button type="button" onClick={() => { setShot(''); setSent('') }} className="min-h-11 rounded-full bg-white/15 px-4 text-sm font-bold">Take again</button> : <span />}</div>
        <div className="relative mt-auto p-5">
          {!shot ? (
            <div className="flex flex-col items-center gap-3">
              <p className="font-bold [text-shadow:0_1px_6px_#0008]">Tap for photo, hold for video</p>
              <button type="button" aria-label="Take a photo. Hold to record a video" onPointerDown={down} onPointerUp={up} onPointerLeave={() => sec >= 0 && up()} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stop('photo') } }} onContextMenu={(e) => e.preventDefault()} className="relative grid size-[88px] touch-none select-none place-items-center">
                <svg viewBox="0 0 88 88" className="absolute inset-0 -rotate-90"><circle cx="44" cy="44" r="40" fill="none" stroke="#ffffff59" strokeWidth="6" /><circle cx="44" cy="44" r="40" fill="none" stroke="#b7a0fb" strokeWidth="6" strokeLinecap="round" strokeDasharray="251.3" strokeDashoffset={251.3 * (1 - Math.max(0, sec) / 15)} className="transition-[stroke-dashoffset] duration-1000 ease-linear" /></svg>
                <span className={`bg-white transition-all ${sec >= 0 ? 'size-9 rounded-xl !bg-lav' : 'size-[66px] rounded-full'}`} />
              </button>
            </div>
          ) : (
            <div>
              <p className="mb-3 text-lg font-bold">Send to</p>
              <div className="grid grid-cols-5 gap-1">{targets.map(([n, i]) => <button key={n} type="button" onClick={() => send(n)} className="flex flex-col items-center gap-1.5 text-xs"><span className={`grid size-12 place-items-center rounded-full ${sent === n ? 'bg-lav text-ink' : 'bg-white/15'}`}>{sent === n ? <Check size={22} strokeWidth={3} /> : i}</span>{n}</button>)}</div>
              <Live className="mt-4 text-center text-sm text-white/80">{sent ? `Sent to ${sent === 'More' ? 'the share menu' : sent}` : `Gone from Calfit in 24 hours${video ? '. Videos can’t go to one friend' : '. Save it to keep it'}`}</Live>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------ workout and new best
/** Log squat sets. Beat your best and the app makes you a record plate to share. */
export function BestDemo() {
  const BEST = 110
  const [kg, setKg] = useState(105)
  const [reps, setReps] = useState(5)
  const [sets, setSets] = useState<[number, number][]>([[100, 5]])
  const [best, setBest] = useState<number | null>(null)
  const finish = () => { const top = Math.max(...sets.map((s) => s[0])); setBest(top > BEST ? top : 0) }
  if (best !== null) return (
    <div className="flex flex-col items-center gap-3 rounded-[36px] bg-pale p-6 text-center">
      {best ? <><motion.div initial={{ scale: 0.3, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={LAND}><Plate kg={String(best)} lift="SQUAT" size={190} /></motion.div><b className="text-3xl font-extrabold">New best</b><p>Squat, up {best - BEST} kg. Share it to your feed and story.</p></>
        : <><b className="text-2xl font-extrabold">Saved</b><p>Only you can see it. Your best is still {BEST} kg.</p></>}
      <Btn kind="ink" onClick={() => { setBest(null); setSets([[100, 5]]) }}>Log again</Btn>
    </div>
  )
  const Step = ({ v, set, by, t, min }: { v: number; set: (n: number) => void; by: number; t: string; min: number }) => (
    <div className="flex items-center justify-between"><button type="button" aria-label={'Less ' + t} onClick={() => set(Math.max(min, v - by))} className="grid size-12 place-items-center rounded-full bg-page"><Minus size={20} /></button><span className="text-center"><b className="block text-5xl font-extrabold tabular-nums leading-none">{v}</b><span className="text-sm text-mute">{t}</span></span><button type="button" aria-label={'More ' + t} onClick={() => set(v + by)} className="grid size-12 place-items-center rounded-full bg-page"><Plus size={20} /></button></div>
  )
  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xl font-extrabold">Squat <span className="text-base font-medium text-mute">Your best is {BEST} kg</span></p>
      <Step v={kg} set={setKg} by={2.5} t="kg" min={0} /><Step v={reps} set={setReps} by={1} t="reps" min={1} />
      <div className="grid grid-cols-2 gap-2"><Btn kind="soft" onClick={() => setSets([...sets, [kg, reps]])}>Add set</Btn><Btn onClick={finish}>Finish</Btn></div>
      <ul className="divide-y divide-line border-t border-line">{sets.map(([k, r], i) => <li key={i} className="flex min-h-11 items-center justify-between"><span>Squat</span><b>{r} × {k} kg</b></li>)}</ul>
      <p className="text-sm text-mute">Tip: add a set over {BEST} kg, then finish.</p>
    </div>
  )
}

/** Tonnes per week, seen only by you. */
export const ProgressBars = () => {
  const h = [6.8, 7.6, 7.1, 8.2, 8.7, 9.4], top = Math.max(...h)
  return (
    <figure>
      <p className="text-3xl font-extrabold leading-tight">8% more than<br />last week</p>
      <div className="mt-5 flex h-40 items-end gap-2">{h.map((x, i) => <div key={i} className="flex flex-1 flex-col items-center gap-1.5"><b className={`text-sm ${i < h.length - 1 ? 'text-mute' : ''}`}>{x}</b><motion.div initial={{ height: 0 }} whileInView={{ height: (x / top) * 120 }} viewport={{ once: true }} transition={{ ...LAND, delay: i * 0.06 }} className={`w-full rounded-2xl ${i === h.length - 1 ? 'bg-lav' : 'bg-page'}`} /></div>)}</div>
      <figcaption className="mt-3 text-sm text-mute">Tonnes lifted, last 6 weeks. Only you see this.</figcaption>
    </figure>
  )
}

/** Streak badges at 7, 14, 30, 50 and 100 days. */
export const Badges = ({ best = 19 }: { best?: number }) => (
  <ul className="grid grid-cols-5 gap-2">{[7, 14, 30, 50, 100].map((b) => { const p = Math.min(1, best / b), ok = p >= 1, len = 2 * Math.PI * 32
    return <li key={b} className="flex flex-col items-center gap-1 text-center"><svg viewBox="0 0 90 90" className="w-full max-w-20" role="img" aria-label={`${b} day badge, ${ok ? 'earned' : `${b - best} to go`}`}><circle cx="45" cy="45" r="41" fill={ok ? '#b7a0fb' : '#f0ebf8'} /><circle cx="45" cy="45" r="32" fill={ok ? '#1b1826' : '#fbf9f5'} />{!ok && <circle cx="45" cy="45" r="32" fill="none" stroke="#b7a0fb" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${len * p} ${len}`} transform="rotate(-90 45 45)" />}<text x="45" y="54" textAnchor="middle" fontSize="26" fontWeight="800" fill={ok ? '#fbf9f5' : '#6b6678'}>{b}</text></svg><span className="text-xs text-mute">{ok ? 'Earned' : `${b - best} to go`}</span></li> })}</ul>
)

// ------------------------------------------------------------ notifications
const FOLLOW = [['priya', 'Priya', 'In your circle'], ['maya', 'Maya', 'Trainer'], ['marcus', 'Marcus', 'In your circle'], ['jo', 'Jo', 'Harbour Fitness Co.']] as const
/** Notify me from: everyone, only the ones you choose, or no one. Quiet hours from 10 pm to 8 am. */
export function NotifyDemo() {
  const [mode, setMode] = useState<'everyone' | 'chosen' | 'none'>('chosen')
  const [chosen, setChosen] = useState<string[]>(['priya', 'maya'])
  const [quiet, setQuiet] = useState(true)
  const Sw = ({ on }: { on: boolean }) => <span aria-hidden="true" className={`flex h-[31px] w-[51px] shrink-0 rounded-full p-0.5 transition-colors ${on ? 'justify-end bg-acc' : 'justify-start bg-line'}`}><motion.span layout transition={LAND} className="size-[27px] rounded-full bg-white shadow" /></span>
  return (
    <div className="flex flex-col gap-1">
      <p className="mb-2 text-xl font-extrabold">Notify me from</p>
      {([['everyone', 'Everyone I follow'], ['chosen', 'Only the ones I choose'], ['none', 'No one']] as const).map(([m, t]) => <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className="flex min-h-12 items-center justify-between rounded-2xl px-3 text-left font-bold hover:bg-page">{t}{mode === m && <Check size={22} strokeWidth={2.5} className="text-acc" />}</button>)}
      <AnimatePresence initial={false}>{mode === 'chosen' && (
        <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">{FOLLOW.map(([id, n, sub]) => { const on = chosen.includes(id); return (
          <li key={id}><button type="button" role="switch" aria-checked={on} onClick={() => setChosen(on ? chosen.filter((x) => x !== id) : [...chosen, id])} className="flex min-h-14 w-full items-center gap-3 rounded-2xl px-3 text-left hover:bg-page"><Avatar id={id} size={38} /><span className="flex-1 leading-tight"><b className="block">{n}</b><span className="text-sm text-mute">{sub}</span></span><Sw on={on} /></button></li>) })}</motion.ul>
      )}</AnimatePresence>
      <button type="button" role="switch" aria-checked={quiet} onClick={() => setQuiet(!quiet)} className="mt-2 flex min-h-14 items-center gap-3 rounded-2xl border-t border-line px-3 pt-2 text-left hover:bg-page"><span className="flex-1 leading-tight"><b className="block">Quiet hours</b><span className="text-sm text-mute">No sound from 10 pm to 8 am</span></span><Sw on={quiet} /></button>
      <p className="mt-2 px-3 text-sm text-mute">Covers check-ins, pokes, posts and trainer notices. You can still find everything in the app.</p>
    </div>
  )
}

// ------------------------------------------------------------ community
const CHAT = [['jo', 'Is it crowded right now?'], ['diego', 'Two racks free'], ['marcus', 'Anyone training legs at 7?']] as const
/** The gym community: the admin decides whether members can chat. */
export function CommunityDemo() {
  const [open, setOpen] = useState(true)
  const [mine, setMine] = useState<string[]>([])
  const reply = ['Me. Spot me on squats?', 'On my way', 'Save me a rack'][mine.length % 3]
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3"><span className="grid size-12 place-items-center rounded-2xl bg-page"><Mark size={26} dot="#b7a0fb" /></span><p className="flex-1 leading-tight"><b className="block text-lg">Northside Strength</b><span className="text-sm text-mute"><b className="text-ink">3 mutuals</b>, 86 members</span></p></div>
      <div className="rounded-[20px] bg-page p-4"><p className="text-sm text-mute">Posted by Northside Strength, 1 h</p><p className="font-bold">New squat rack is in. Who breaks it in first?</p></div>
      {CHAT.map(([id, x]) => <div key={id} className="flex items-end gap-2"><Avatar id={id} size={32} /><span className="rounded-[20px] bg-page px-4 py-2.5">{x}</span></div>)}
      {mine.map((x, i) => <motion.span key={i} initial={{ scale: 0.6, x: 40 }} animate={{ scale: 1, x: 0 }} transition={LAND} className="ml-auto rounded-[20px] bg-lav px-4 py-2.5">{x}</motion.span>)}
      {open ? <Btn kind="soft" onClick={() => setMine([...mine, reply])}>Send “{reply}”</Btn> : <p className="py-3 text-center text-mute">Only admins can post here</p>}
      <label className="flex min-h-12 cursor-pointer items-center justify-between gap-3 border-t border-line pt-3 font-bold">Admin: let members chat<input type="checkbox" checked={open} onChange={() => setOpen(!open)} className="size-6 accent-acc" /></label>
    </div>
  )
}

// ------------------------------------------------------------ scan to join
/** The first screen of the app, and the gym code that joins you to your gym. */
export const JoinCard = () => (
  <div className="flex aspect-[9/14] w-full max-w-[300px] flex-col rounded-[36px] bg-lav p-6">
    <div className="grid flex-1 place-items-center"><Mark size={150} dot="#fff" /></div>
    <p className="text-4xl font-extrabold leading-[1.02] tracking-tight">Show up.<br />Together.</p>
    <p className="mt-2 mb-5">Your gym, your people, your streak.</p>
    <span className="grid min-h-12 place-items-center rounded-full bg-app font-bold">Get started</span>
  </div>
)

