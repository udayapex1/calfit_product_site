'use client'
import { BadgeCheck, Check, CircleDashed, Clock, Heart, MessageCircle, Plus, RotateCcw } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { byId } from '@/lib/data'
import { Avatar, PostArt, Shape } from './art'
import { Logo } from './logo'
import { Num } from './num'
import { btn, Tag } from './ui'

// Small pressable versions of app screens, with fictional people. Labels and colours follow the app.
const pill = (on: boolean) => `min-h-11 rounded-full px-4 font-bold transition ${on ? 'bg-ink text-white' : 'bg-app hover:bg-page'}`
const Verified = () => <BadgeCheck size={22} className="shrink-0 fill-mint" role="img" aria-label="Verified" />

function Bars({ data, label }: { data: (readonly [string, number])[]; label: string }) {
  const max = Math.max(...data.map((d) => d[1]))
  return (
    <div role="img" aria-label={label} className="flex h-36 items-end gap-2">
      {data.map(([k, v], i) => <div key={k} className="flex h-full flex-1 flex-col justify-end text-center text-sm font-bold"><div className={`rounded-xl transition-[height] duration-500 ${i === data.length - 1 ? 'bg-lav' : 'bg-page'}`} style={{ height: `${(v / max) * 82}%` }} /><span className="mt-1.5 leading-none">{k}</span></div>)}
    </div>
  )
}

const SETS = [[60, 8], [70, 6], [75, 5], [80, 5], [80, 4]] as const
const WEEKS = [['W1', 3100], ['W2', 3650], ['W3', 3400], ['W4', 4200]] as const
/** Each added set raises this week's total. */
export function LogDemo() {
  const [n, setN] = useState(2)
  const total = 3200 + SETS.slice(0, n).reduce((a, [kg, reps]) => a + kg * reps, 0)
  const full = n === SETS.length
  return (
    <div>
      <div className="flex items-center justify-between gap-3"><p className="text-lg font-extrabold">Squat</p><button type="button" onClick={() => setN(full ? 2 : n + 1)} className={btn('ink', true)}>{full ? <><RotateCcw size={16} />Start over</> : <><Plus size={17} />Add set</>}</button></div>
      <div className="@container"><ol className="mt-3 grid min-h-[6.25rem] grid-cols-3 content-start gap-1.5 @max-[270px]:min-h-[9.5rem] @max-[270px]:grid-cols-2">{SETS.slice(0, n).map(([kg, reps], i) => <li key={i} className="rounded-2xl bg-mint px-2 py-2.5 text-center font-bold tabular-nums"><span className="sr-only">Set {i + 1}: </span>{kg} kg × {reps}</li>)}</ol></div>
      <p role="status" className="mb-3 mt-4 leading-tight"><span className="block text-3xl font-extrabold tabular-nums tracking-tight"><Num value={total} /> kg</span>lifted this week</p>
      <Bars label="Weight lifted per week, last five weeks" data={[...WEEKS, ['Now', total]]} />
    </div>
  )
}

const TONES = [['Lavender', '#b7a0fb'], ['Sun', '#ffbd59'], ['Sky', '#a9caff'], ['Rose', '#ffa8f5'], ['Lemon', '#ffe24a']] as const
/** The picture people share after a record, in the app's five colours. */
export function ShareCardDemo() {
  const [tone, setTone] = useState<number>(4)
  return (
    <div className="@container">
      <div data-tilt="16" role="img" aria-label={`Share card: 80 kg bench press, verified, on ${TONES[tone][0].toLowerCase()}`} className="relative mx-auto flex aspect-[4/5] w-full max-w-[300px] flex-col overflow-hidden rounded-[28px] p-6 transition-colors duration-300" style={{ backgroundColor: TONES[tone][1] }}>
        <div className="absolute -right-5 top-10"><Shape kind="ring" color="orange" size={116} rotate={14} /></div>
        <div className="absolute right-9 top-24 @max-[250px]:hidden"><Shape kind="dumbbell" color="slate" size={108} rotate={-18} /></div>
        <div aria-hidden="true" className="relative flex h-full flex-col">
          <Logo size={20} dot="#ffffff" />
          <div className="mt-auto"><Tag className="bg-ink text-white"><BadgeCheck size={15} />Verified</Tag><p className="display mt-2 text-[5.5rem]">80</p><p className="display text-3xl">kg bench press.</p><p className="mt-3 text-sm font-bold">Alex Morgan · Northside Strength</p></div>
        </div>
      </div>
      <div role="group" aria-label="Card colour" className="mt-4 flex justify-center gap-1.5">{TONES.map(([name, c], i) => <button key={name} type="button" aria-label={name} aria-pressed={i === tone} onClick={() => setTone(i)} className="grid size-11 place-items-center rounded-full transition active:scale-95" style={{ backgroundColor: c }}>{i === tone && <Check size={20} strokeWidth={3} />}</button>)}</div>
    </div>
  )
}

export const RecordChart = () => (
  <div>
    <p className="flex flex-wrap items-center justify-between gap-2"><span className="text-lg font-extrabold">Bench press</span><Tag className="bg-mint">+15 kg since August</Tag></p>
    <div className="mt-4"><Bars label="Bench press record: 65 kg in August, 67.5 in September, 72.5 in October, 77.5 in November, 80 in December" data={[['65', 65], ['67.5', 67.5], ['72.5', 72.5], ['77.5', 77.5], ['80 kg', 80]]} /></div>
  </div>
)

const LIFTS: Record<string, [id: string, kg: number, reps: number, verified: boolean][]> = {
  'Bench press': [['marcus', 120, 3, true], ['maya', 85, 4, false], ['alex', 80, 5, true], ['diego', 77.5, 6, true], ['priya', 50, 5, false]],
  Squat: [['marcus', 165, 2, true], ['alex', 110, 5, true], ['maya', 105, 6, true], ['diego', 100, 5, false], ['priya', 80, 5, true]],
  Deadlift: [['marcus', 190, 2, false], ['diego', 150, 3, true], ['alex', 140, 4, true], ['maya', 130, 5, true], ['priya', 95, 5, false]],
}
const PODIUM = ['bg-lemon', 'bg-line', 'bg-sun']
export function RankDemo() {
  const [lift, setLift] = useState('Bench press')
  const [only, setOnly] = useState(false)
  return (
    <div>
      <div role="group" aria-label="Exercise" className="flex flex-wrap gap-1.5">{Object.keys(LIFTS).map((l) => <button key={l} type="button" aria-pressed={l === lift} onClick={() => setLift(l)} className={pill(l === lift)}>{l}</button>)}</div>
      <div role="group" aria-label="Which lifts" className="mt-1.5 flex flex-wrap gap-1.5">{[false, true].map((v) => <button key={String(v)} type="button" aria-pressed={v === only} onClick={() => setOnly(v)} className={pill(v === only)}>{v ? 'Verified only' : 'All lifts'}</button>)}</div>
      <ol className="@container mt-4 min-h-[19.5rem] space-y-1.5">{LIFTS[lift].filter((l) => !only || l[3]).map(([id, kg, reps, ok], i) => (
        <li key={id} className={`flex h-14 items-center gap-2.5 rounded-full pl-2 pr-4 ${id === 'alex' ? 'bg-lav' : 'bg-app'}`}>
          <span className={`grid size-8 shrink-0 place-items-center rounded-full font-extrabold ${PODIUM[i] ?? ''}`}>{i + 1}</span><span className="shrink-0 @max-[270px]:hidden"><Avatar id={id} size={36} /></span>
          <strong className="min-w-0 flex-1 truncate">{id === 'alex' ? 'You' : byId(id).name.split(' ')[0]}</strong>{ok && <Verified />}<span className="whitespace-nowrap font-extrabold tabular-nums">{kg} kg × {reps}</span>
        </li>
      ))}</ol>
    </div>
  )
}

export function FriendDemo() {
  const [liked, setLiked] = useState(false)
  const [cheered, setCheered] = useState('')
  return (
    <div>
      <div className="flex items-center gap-3"><Avatar id="priya" size={46} /><p className="leading-tight"><strong>Priya Nair</strong> set a new record<span className="block text-sm text-mute">18 min ago</span></p></div>
      <div className="mt-4 flex items-center gap-2 rounded-3xl bg-sun px-4 py-3"><p className="flex-1 leading-tight"><strong className="block">Squat</strong><span className="text-sm">+5 kg</span></p><Verified /><span className="whitespace-nowrap text-xl font-extrabold">80 kg × 5</span></div>
      <div className="mt-2 flex gap-5"><button type="button" aria-pressed={liked} onClick={() => setLiked(!liked)} className="flex min-h-11 items-center gap-2 font-bold"><Heart size={21} className={liked ? 'fill-[#d92d4a] text-[#d92d4a]' : ''} />{liked ? 13 : 12} likes</button><span className="flex min-h-11 items-center gap-2 font-bold"><MessageCircle size={20} />1 comment</span></div>
      <p className="mt-1 rounded-3xl bg-app px-4 py-3"><strong>Marcus</strong> That depth. Clean.</p>
      <div className="mt-3 space-y-1.5">{['Strong work! Keep it going.', 'Proud of you. See you at the gym!'].map((c) => <button key={c} type="button" aria-pressed={c === cheered} onClick={() => setCheered(c === cheered ? '' : c)} className={`min-h-12 w-full rounded-3xl px-3 py-2 font-bold transition active:scale-[.98] ${c === cheered ? 'bg-mint' : 'bg-ink text-white'}`}>{c}</button>)}</div>
      <p role="status" className="mt-2 text-center text-sm font-bold text-mute">{cheered ? 'Cheer sent to Priya' : 'Pick a cheer to send'}</p>
    </div>
  )
}

export const ProfileDemo = () => (
  <div>
    <div className="flex items-center gap-4"><Avatar id="jo" size={72} /><p className="leading-tight"><strong className="block text-2xl tracking-tight">Jo Kim</strong>Mobility first, then everything else.</p></div>
    <dl className="my-4 grid grid-cols-3 gap-2">{[['day streak', 18], ['badges', 3], ['records', 6]].map(([k, v]) => <div key={k} className="flex flex-col-reverse rounded-3xl bg-app px-2 py-3 text-center"><dt className="text-sm font-bold">{k}</dt><dd className="text-3xl font-extrabold"><Num value={v as number} /></dd></div>)}</dl>
    <div aria-hidden="true"><PostArt n={2} /></div>
    <p className="mt-3 text-lg">Thirty minutes of hips and shoulders. Rest days count too.</p>
  </div>
)

const SWITCHES = {
  phone: [['Friends', 'Priya set a new record: squat, 80 kg.'], ['Gym', 'New notice: open until noon on Sunday.'], ['Fees', 'Your membership fee is due soon.'], ['Streak and badges', 'Check in today to keep your streak.']],
  email: [['Fees', 'When a fee is due, and a receipt when you pay.'], ['Gym', 'When you are approved, and pinned notices.'], ['New followers', 'One email a day at most.']],
}
export function SwitchDemo({ kind }: { kind: keyof typeof SWITCHES }) {
  const [off, setOff] = useState<string[]>([])
  return (
    <div className="space-y-1.5">{SWITCHES[kind].map(([title, text]) => {
      const on = !off.includes(title)
      return (
        <button key={title} type="button" role="switch" aria-checked={on} onClick={() => setOff(on ? [...off, title] : off.filter((x) => x !== title))} className={`flex min-h-[4.75rem] w-full items-center gap-4 rounded-3xl px-4 py-3 text-left transition-colors ${on ? 'bg-mint' : 'bg-app'}`}>
          <span className="flex-1 leading-snug"><strong className="block text-lg">{title}</strong>{text}</span>
          <span className={`flex h-8 w-14 shrink-0 rounded-full p-1 transition-colors ${on ? 'bg-ink' : 'bg-ink/50'}`}><span className={`size-6 rounded-full bg-white transition-transform ${on ? 'translate-x-6' : ''}`} /></span>
        </button>
      )
    })}</div>
  )
}

const STEPS = [
  { icon: CircleDashed, tag: 'Self-reported', tone: 'bg-app', cta: 'Ask your gym to verify' },
  { icon: Clock, tag: 'Waiting for your gym', tone: 'bg-lemon', cta: 'Answer as the trainer: verify' },
  { icon: BadgeCheck, tag: 'Verified', tone: 'bg-mint', cta: 'Start over' },
]
export function VerifyStepsDemo() {
  const [step, setStep] = useState(0)
  return (
    <div>
      <div className="rounded-3xl bg-app p-5"><p className="font-bold">Your record</p><p className="display mt-1 text-5xl">80 kg × 5</p><p className="mt-1 text-lg">Bench press</p></div>
      <ol className="mt-3 space-y-1.5">{STEPS.map(({ icon: Icon, tag, tone }, i) => <li key={tag} aria-current={i === step ? 'step' : undefined} className={`flex min-h-12 items-center gap-3 rounded-full px-5 transition-colors ${i === step ? `${tone} font-extrabold` : 'text-mute'}`}><Icon size={20} aria-hidden="true" />{tag}</li>)}</ol>
      <p role="status" className="sr-only">{STEPS[step].tag}</p>
      <button type="button" onClick={() => setStep((step + 1) % 3)} className={`${btn(step === 2 ? 'outline' : 'ink', true)} mt-3 w-full`}>{STEPS[step].cta}</button>
    </div>
  )
}

const WAITING = [['diego', 'Deadlift · Today', '150 kg × 3'], ['priya', 'Squat · Yesterday', '80 kg × 5']] as const
/** Owner and trainer side: approve or decline what members sent in. */
export function VerifyQueueDemo() {
  const [done, setDone] = useState<Record<string, string>>({})
  return (
    <div className="rounded-[36px] bg-white p-5 sm:p-8">
      <p className="text-2xl font-extrabold tracking-tight">Lifts to verify</p>
      <ul className="mt-5 space-y-3">{WAITING.map(([id, what, lift]) => (
        <li key={id} className="rounded-[28px] bg-app p-4">
          <div className="flex flex-wrap items-center gap-3"><Avatar id={id} size={50} /><p className="flex-1 whitespace-nowrap leading-tight"><strong className="block text-lg">{byId(id).name}</strong>{what}</p><strong className="whitespace-nowrap text-xl">{lift}</strong></div>
          <div className="mt-4 flex min-h-11 items-center gap-2">{done[id]
            ? <><p role="status" className="flex-1"><Tag className={done[id] === 'Verified' ? 'bg-mint' : 'bg-white'}>{done[id] === 'Verified' && <BadgeCheck size={16} />}{done[id]}</Tag></p><button type="button" onClick={() => setDone({ ...done, [id]: '' })} className="min-h-11 px-3 font-bold underline underline-offset-4">Undo</button></>
            : <><button type="button" aria-label={`Verify ${byId(id).name}`} onClick={() => setDone({ ...done, [id]: 'Verified' })} className={`${btn('ink', true)} flex-1`}>Verify</button><button type="button" aria-label={`Decline ${byId(id).name}`} onClick={() => setDone({ ...done, [id]: 'Not verified' })} className={`${btn('light', true)} flex-1`}>Decline</button></>}</div>
        </li>
      ))}</ul>
    </div>
  )
}

/** White card on the features page: what it is called, what it does, and a version to press. */
export const Feature = ({ name, title, text, points, className = 'bg-white', wide, children }: { name: string; title: string; text: string; points?: string[]; className?: string; wide?: boolean; children?: ReactNode }) => (
  <article data-tilt="2.5" className={`rounded-[40px] p-5 sm:p-9 ${wide ? 'grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.25fr]' : 'flex flex-col gap-8'} ${className}`}>
    <div>
      <p className="font-bold">{name}</p>
      <h3 className="mt-1 text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-none tracking-tight">{title}</h3>
      <p className="mt-4 max-w-[48ch] text-lg leading-relaxed">{text}</p>
      {points && <ul className="mt-5 space-y-2.5">{points.map((p) => <li key={p} className="flex gap-3 text-lg font-bold leading-snug"><span className="mt-px grid size-6 shrink-0 place-items-center rounded-full bg-ink text-white"><Check size={14} strokeWidth={3} aria-hidden="true" /></span>{p}</li>)}</ul>}
    </div>
    {children && <div className={wide ? '' : 'mt-auto'}>{children}</div>}
  </article>
)
