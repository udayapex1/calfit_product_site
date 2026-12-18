'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Heart, MapPin, Plus, Send, Timer, Trophy } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { byId, CHALLENGES, POSTS, SESSIONS, WEEK } from '@/lib/data'
import { METRICS, num } from '@/lib/score'
import { Avatar, PostArt, Shape } from './art'
import { btn, Meter, Tag } from './ui'

const Panel = ({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) => (
  <section className={`rounded-[36px] bg-white p-6 sm:p-8 ${className}`}><h3 className="mb-5 text-2xl font-extrabold tracking-tight">{title}</h3>{children}</section>
)
const pill = (on: boolean) => `min-h-11 rounded-full px-4 font-bold transition ${on ? 'bg-ink text-white' : 'bg-app hover:bg-page'}`

export function SetLogger() {
  const [lb, setLb] = useState(false)
  const [kg, setKg] = useState([75, 77.5, 80, 82.5])
  const [done, setDone] = useState([true, false, false, false])
  const [ends, setEnds] = useState(0)
  const [now, setNow] = useState(0)
  useEffect(() => {
    if (!ends) return
    const t = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(t)
  }, [ends])
  const k = lb ? 2.20462 : 1, unit = lb ? 'lb' : 'kg'
  const rest = ends ? Math.max(0, Math.ceil((ends - now) / 1000)) : 0
  const best = Math.max(80, ...kg.filter((_, i) => done[i]))
  const toggle = (i: number) => {
    if (!done[i]) { setNow(Date.now()); setEnds(Date.now() + 90000) }
    setDone(done.map((d, j) => (j === i ? !d : d)))
  }
  return (
    <Panel title="Bench Press" className="relative">
      <div role="group" aria-label="Units" className="absolute right-6 top-5 flex gap-1 sm:right-8 sm:top-7">{[false, true].map((x) => <button key={String(x)} type="button" aria-pressed={lb === x} onClick={() => setLb(x)} className={pill(lb === x)}>{x ? 'lb' : 'kg'}</button>)}</div>
      <ul className="space-y-2">{kg.map((w, i) => (
        <li key={i} className={`flex items-center gap-2 rounded-3xl p-2 pl-4 transition-colors sm:gap-4 ${done[i] ? 'bg-mint' : 'bg-app'}`}>
          <strong className="whitespace-nowrap">Set {i + 1}</strong>
          <div className="ml-auto flex items-center gap-1">
            <button type="button" aria-label={`Set ${i + 1}: less weight`} onClick={() => setKg(kg.map((x, j) => (j === i ? Math.max(0, x - 2.5) : x)))} className="grid size-11 place-items-center rounded-full bg-white text-xl font-bold">−</button>
            <span className="w-[4.6rem] text-center font-extrabold tabular-nums">{Math.round(w * k * 2) / 2} {unit}</span>
            <button type="button" aria-label={`Set ${i + 1}: more weight`} onClick={() => setKg(kg.map((x, j) => (j === i ? x + 2.5 : x)))} className="grid size-11 place-items-center rounded-full bg-white text-xl font-bold">+</button>
          </div>
          <span className="max-sm:hidden">× 8</span>
          <button type="button" aria-pressed={done[i]} aria-label={`Mark set ${i + 1} done`} onClick={() => toggle(i)} className={`grid size-12 shrink-0 place-items-center rounded-2xl ${done[i] ? 'bg-ink text-white' : 'border-2 border-ink/25 bg-white text-ink/30'}`}><Check size={20} /></button>
        </li>
      ))}</ul>
      <div className="mt-4 flex flex-wrap gap-2">
        <p className="rounded-full bg-ink px-5 py-3 font-bold text-white tabular-nums">Volume {num(kg.reduce((a, w, i) => a + (done[i] ? w * 8 : 0), 0) * k)} {unit}</p>
        <p className="flex items-center gap-2 rounded-full bg-sun px-5 py-3 font-bold tabular-nums"><Timer size={18} />{rest ? `Rest ${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}` : 'Tick a set to rest'}</p>
        <p role="status">{best > 80 && <span className="flex items-center gap-2 rounded-full bg-lemon px-5 py-3 font-bold"><Trophy size={18} />New record: {Math.round(best * k * 2) / 2} {unit}</span>}</p>
      </div>
    </Panel>
  )
}

const LIFTS = { 'Bench Press': [64, 66, 67, 69, 70, 72, 73, 75, 76, 77, 79, 80], 'Back Squat': [88, 91, 93, 95, 98, 100, 102, 104, 105, 107, 108, 110], Deadlift: [112, 116, 120, 122, 125, 128, 130, 132, 134, 136, 138, 140] }
export function Strength() {
  const [lift, setLift] = useState<keyof typeof LIFTS>('Bench Press')
  const v = LIFTS[lift], lo = v[0], hi = v[11]
  const pts = v.map((y, i) => [14 + i * 34, 150 - ((y - lo) / (hi - lo)) * 118])
  return (
    <Panel title="Strength over 12 weeks">
      <div role="group" aria-label="Lift" className="flex flex-wrap gap-2">{(Object.keys(LIFTS) as (keyof typeof LIFTS)[]).map((l) => <button key={l} type="button" aria-pressed={l === lift} onClick={() => setLift(l)} className={pill(l === lift)}>{l}</button>)}</div>
      <p className="mt-5 text-lg"><strong className="text-4xl font-extrabold tracking-tight">{hi} kg</strong> estimated 1RM, up {hi - lo} kg</p>
      <svg viewBox="0 0 400 170" role="img" aria-label={`${lift}: ${lo} kg in week 1 to ${hi} kg in week 12`} className="mt-3 w-full overflow-visible">
        <motion.polyline key={lift} points={pts.map((p) => p.join()).join(' ')} fill="none" stroke="#12121a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0, pathSpacing: 2 }} whileInView={{ pathLength: 1, pathSpacing: 2 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: 'easeOut' }} />
        <circle cx={pts[11][0]} cy={pts[11][1]} r="10" fill="#ffe24a" stroke="#12121a" strokeWidth="5" />
      </svg>
    </Panel>
  )
}

export function Booking() {
  const [booked, setBooked] = useState(['s1'])
  return (
    <Panel title="Classes this week">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{SESSIONS.map((s) => {
        const on = booked.includes(s.id)
        return <li key={s.id} className="flex items-center gap-3 rounded-[28px] bg-app p-3"><span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-center text-sm font-extrabold leading-tight">{WEEK.find((d) => d[1] === s.day)![0]}<br />{s.day}</span><span className="min-w-0 flex-1 leading-tight"><strong className="block">{s.title}</strong><span className="text-sm text-mute">{s.time}, {s.room}</span></span><button type="button" aria-pressed={on} aria-label={`${on ? 'Cancel' : 'Book'} ${s.title}`} onClick={() => setBooked(on ? booked.filter((x) => x !== s.id) : [...booked, s.id])} className={`min-h-11 rounded-full px-4 text-sm font-bold ${on ? 'bg-ink text-white' : 'bg-white'}`}>{on ? 'Booked' : 'Book'}</button></li>
      })}</ul>
    </Panel>
  )
}

export function FeedPost() {
  const [liked, setLiked] = useState(false)
  return (
    <Panel title="Feed">
      <div className="flex items-center gap-3"><Avatar id="priya" size={48} /><p className="leading-tight"><strong className="block">Priya Nair</strong><span className="text-sm text-mute">Leg Day, 58 min, 7,420 kg</span></p><Tag className="ml-auto bg-lemon">1 PR</Tag></div>
      <p className="my-4 text-lg">First bodyweight squat for reps. Six months ago the empty bar felt heavy.</p>
      <PostArt n={0} />
      <button type="button" aria-pressed={liked} aria-label="Like this post" onClick={() => setLiked(!liked)} className={`mt-4 flex min-h-12 items-center gap-2 rounded-full px-5 font-bold tabular-nums transition ${liked ? 'bg-rose' : 'bg-app'}`}><motion.span key={String(liked)} initial={{ scale: liked ? 1.7 : 1 }} animate={{ scale: 1 }}><Heart size={20} fill={liked ? 'currentColor' : 'none'} /></motion.span>{64 + (liked ? 1 : 0)}</button>
      <ul aria-label="Comments" className="mt-5 space-y-3">{POSTS[0].comments.map((c) => <li key={c.by} className="flex items-center gap-3"><Avatar id={c.by} size={40} /><p className="rounded-3xl bg-app px-4 py-2.5"><strong>{byId(c.by).name}</strong> {c.text}</p></li>)}</ul>
    </Panel>
  )
}

export function CheckIn() {
  const [inside, setInside] = useState(false)
  const ids = ['priya', 'maya', 'diego', 'marcus']
  return (
    <Panel title="Check in">
      <p className="text-lg">{inside ? 'You and 4 others are' : '4 people you follow are'} at Northside Strength.</p>
      <div className="my-6 flex -space-x-3">{ids.map((i) => <Avatar key={i} id={i} size={64} ring />)}<AnimatePresence>{inside && <motion.span initial={{ scale: 0, x: 30 }} animate={{ scale: 1, x: 0 }} exit={{ scale: 0 }} transition={{ type: 'spring', bounce: 0.5 }}><Avatar id="alex" size={64} ring /></motion.span>}</AnimatePresence></div>
      <button type="button" aria-pressed={inside} onClick={() => setInside(!inside)} className={btn(inside ? 'outline' : 'ink')}><MapPin size={19} />{inside ? 'Checked in' : 'Check in'}</button>
    </Panel>
  )
}

const REPLIES = ['Sounds good. See you on the floor.', 'Nice work. Keep it going.', 'Yes, 6 pm works for me.']
export function Chat() {
  const [log, setLog] = useState([{ me: false, text: 'Squat session on Friday?' }])
  const [text, setText] = useState('')
  const waiting = log.at(-1)!.me
  useEffect(() => {
    if (!waiting) return
    const t = setTimeout(() => setLog((l) => [...l, { me: false, text: REPLIES[(l.length / 2 - 1) % REPLIES.length | 0] }]), 1100)
    return () => clearTimeout(t)
  }, [waiting])
  return (
    <Panel title="Messages">
      <div className="flex h-44 flex-col gap-2 overflow-y-auto" aria-live="polite" tabIndex={0} role="log" aria-label="Chat with Priya">{log.map((m, i) => <motion.p key={i} initial={i ? { y: 14, scale: 0.94 } : false} animate={{ y: 0, scale: 1 }} className={`w-fit max-w-[85%] rounded-3xl px-4 py-2.5 ${m.me ? 'ml-auto bg-ink text-white' : 'bg-page'}`}>{m.text}</motion.p>)}{waiting && <p className="w-fit rounded-3xl bg-page px-4 py-2.5">Priya is typing…</p>}</div>
      <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (text.trim() && !waiting) { setLog([...log, { me: true, text: text.trim() }]); setText('') } }}>
        <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Message Priya" placeholder="Message Priya" maxLength={140} className="min-h-12 w-full min-w-0 rounded-full bg-app px-5 text-base" />
        <button type="submit" aria-label="Send" className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white"><Send size={18} /></button>
      </form>
      <p className="mt-2 text-sm text-mute">Replies here are simulated.</p>
    </Panel>
  )
}

const ART = [['ring', 'orange'], ['dumbbell', 'slate'], ['block', 'violet'], ['ball', 'pink']] as const
const TONES = ['bg-lemon', 'bg-sky', 'bg-mint', 'bg-sun']
export function Challenges() {
  const [list, setList] = useState(CHALLENGES)
  return (
    <div className="grid gap-5 sm:grid-cols-2">{list.map((c, i) => {
      const full = c.done >= c.goal, step = c.unit === 'kg' ? 2500 : 1
      return (
        <section key={c.id} className={`relative overflow-hidden rounded-[36px] p-7 ${TONES[i]}`}>
          <Shape kind={ART[i][0]} color={ART[i][1]} size={130} rotate={16} className="absolute -right-4 -top-4" />
          <p className="font-bold">{c.kind} challenge. {c.ends}</p>
          <h3 className="mt-2 max-w-[9ch] text-4xl font-extrabold leading-none tracking-tight">{c.title}</h3>
          <p className="mb-6 mt-3 max-w-[24ch] text-lg">{c.desc}</p>
          <Meter value={(c.done / c.goal) * 100} label={c.title} track="bg-white/65" />
          <div className="mt-4 flex items-center justify-between gap-3"><p className="font-bold tabular-nums" aria-live="polite">{num(c.done)} of {num(c.goal)} {c.unit}</p><button type="button" disabled={full} onClick={() => setList(list.map((x) => (x.id === c.id ? { ...x, done: Math.min(x.goal, x.done + step) } : x)))} className={btn(full ? 'light' : 'ink', true)}>{full ? <><Trophy size={16} />Earned</> : <><Plus size={16} />Log</>}</button></div>
        </section>
      )
    })}</div>
  )
}

export const Formula = () => (
  <Panel title="What the score counts">
    <div role="img" aria-label={METRICS.map((m) => `${m.label} ${m.weight} percent`).join(', ')} className="flex h-20 gap-1.5">{METRICS.map((m, i) => <div key={m.label} className={`rounded-2xl ${['bg-ink', 'bg-lav', 'bg-sky', 'bg-sun', 'bg-rose', 'bg-lemon'][i]}`} style={{ flex: m.weight }} />)}</div>
    <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">{METRICS.map((m, i) => <li key={m.label} className="flex gap-3"><span className={`mt-1 size-4 shrink-0 rounded-full ${['bg-ink', 'bg-lav', 'bg-sky', 'bg-sun', 'bg-rose', 'bg-lemon'][i]}`} /><p><strong>{m.label}, {m.weight}%</strong><span className="block text-mute">{m.note}</span></p></li>)}</ul>
  </Panel>
)

const FACTORS = [['Client sessions completed', 40, 94], ['Client progress', 30, 88], ['Sessions led', 20, 90], ['Member feedback', 10, 96]] as const
export const TrainerOfMonth = () => (
  <Panel title="Trainer of the Month">
    <div className="mb-6 flex items-center gap-4"><Avatar id="maya" size={72} /><p className="text-lg leading-tight"><strong className="block text-2xl font-extrabold">{byId('maya').name}</strong>Same four measures for every coach. No votes.</p></div>
    <div className="space-y-4">{FACTORS.map(([l, w, v]) => <div key={l}><p className="mb-1.5 flex justify-between font-bold"><span>{l} ({w}%)</span><span>{v}</span></p><Meter value={v} label={l} /></div>)}</div>
  </Panel>
)

export function Controls() {
  const [on, setOn] = useState([true, true, true, false])
  return (
    <div className="divide-y divide-ink/15">{[['Public profile', 'Members outside your gym can find you'], ['Show me on leaderboards', 'Off means you disappear from every board'], ['Push notifications', 'Likes, invites and plan changes'], ['Weekly email summary', 'Off until you ask for it']].map(([l, h], i) => (
      <button key={l} type="button" role="switch" aria-checked={on[i]} onClick={() => setOn(on.map((x, j) => (j === i ? !x : x)))} className="flex w-full items-center justify-between gap-5 py-5 text-left">
        <span><span className="block text-xl font-extrabold">{l}</span><span className="text-ink/80">{h}</span></span>
        <span className={`flex h-9 w-16 shrink-0 rounded-full p-1 transition-colors ${on[i] ? 'justify-end bg-ink' : 'justify-start bg-ink/30'}`}><motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 32 }} className="size-7 rounded-full bg-white" /></span>
      </button>
    ))}</div>
  )
}
