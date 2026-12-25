'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, QrCode, RefreshCw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { byId } from '@/lib/data'
import { num } from '@/lib/score'
import { Avatar } from './art'
import { Num } from './num'
import { PhoneFrame } from './phone'
import { btn } from './ui'

const FEES = [['priya', 1500, true], ['alex', 1500, false], ['marcus', 4000, true], ['nina', 1500, false], ['diego', 4000, false]] as const

/** Fee book: tap to mark a payment the gym has received. */
export function FeeBook() {
  const [paid, setPaid] = useState<string[]>(FEES.filter((f) => f[2]).map((f) => f[0]))
  const [dueOnly, setDueOnly] = useState(false)
  const total = FEES.reduce((a, [, n]) => a + n, 0), got = FEES.reduce((a, [id, n]) => a + (paid.includes(id) ? n : 0), 0)
  return (
    <div className="rounded-[36px] bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <p role="status" className="leading-tight"><span className="display block text-6xl tabular-nums">₹<Num value={got} /></span><span className="text-lg">received of ₹{num(total)} this month</span></p>
        <button type="button" aria-pressed={dueOnly} onClick={() => setDueOnly(!dueOnly)} className={`min-h-11 rounded-full px-5 font-bold transition ${dueOnly ? 'bg-ink text-white' : 'bg-app hover:bg-page'}`}>Only unpaid</button>
      </div>
      <div className="mt-5 h-3 overflow-hidden rounded-full bg-ink/12"><div className="h-full rounded-full bg-ink transition-transform duration-500" style={{ transform: `translateX(${(got / total) * 100 - 100}%)` }} /></div>
      <ul className="mt-6 min-h-[22rem] space-y-2">
        <AnimatePresence initial={false} mode="popLayout">
          {FEES.filter(([id]) => !dueOnly || !paid.includes(id)).map(([id, n]) => {
            const on = paid.includes(id)
            return <motion.li layout key={id} exit={{ x: 80, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 28 }} className={`flex items-center gap-3 rounded-full p-2 transition-colors ${on ? 'bg-pale' : 'bg-app'}`}><Avatar id={id} size={44} /><span className="min-w-0 flex-1 leading-tight"><strong className="block truncate">{byId(id).name}</strong><span className="text-sm">₹{num(n)}</span></span><button type="button" aria-pressed={on} aria-label={`${byId(id).name}: ${on ? 'paid, undo' : 'mark paid'}`} onClick={() => setPaid(on ? paid.filter((x) => x !== id) : [...paid, id])} className={`flex min-h-11 items-center gap-1.5 rounded-full px-5 font-bold ${on ? '' : 'bg-ink text-white'}`}>{on ? <><Check size={17} strokeWidth={3} />Paid</> : 'Mark paid'}</button></motion.li>
          })}
        </AnimatePresence>
        {dueOnly && paid.length === FEES.length && <li className="py-10 text-center text-xl font-extrabold">Everyone has paid.</li>}
      </ul>
    </div>
  )
}

// illustration only: finder squares plus a fixed pattern, not a working code
const QR = Array.from({ length: 169 }, (_, i) => {
  const x = i % 13, y = Math.floor(i / 13)
  const f = (a: number, b: number) => a < 4 && b < 4
  if (f(x, y) || f(12 - x, y) || f(x, 12 - y)) return false
  return (x * 7 + y * 11 + x * y * 3) % 5 < 2
})

/** Member side of a check-in: scan, confirm distance, done. */
export function QrCheckIn() {
  const [state, setState] = useState<'ready' | 'scan' | 'in'>('ready')
  useEffect(() => {
    if (state !== 'scan') return
    const t = setTimeout(() => setState('in'), 1700)
    return () => clearTimeout(t)
  }, [state])
  return (
    <div className="flex flex-col items-center gap-6">
      <PhoneFrame label="Checking in by scanning the gym's QR code">
        <div className={`flex h-full flex-col items-center justify-center gap-6 px-6 text-center transition-colors duration-500 ${state === 'in' ? 'bg-pale' : 'bg-page'}`}>
          <div className="relative">
            <motion.svg viewBox="0 0 13 13" className="size-44 rounded-[28px] bg-white p-4" shapeRendering="crispEdges" animate={{ scale: state === 'in' ? 0.82 : 1 }}>
              {QR.map((on, i) => on && <rect key={i} x={i % 13} y={Math.floor(i / 13)} width="1" height="1" fill="#1b1826" />)}
              {[[0, 0], [10, 0], [0, 10]].map(([x, y]) => <g key={`${x}-${y}`}><rect x={x + 0.25} y={y + 0.25} width="2.5" height="2.5" fill="none" stroke="#1b1826" strokeWidth=".5" /><rect x={x + 1} y={y + 1} width="1" height="1" fill="#1b1826" /></g>)}
            </motion.svg>
            {state === 'scan' && <motion.span className="absolute inset-x-2 top-2 h-1.5 rounded-full bg-[#6a48dd]" animate={{ y: [0, 158, 0] }} transition={{ duration: 1.6, ease: 'easeInOut' }} />}
            {state === 'in' && <motion.span initial={{ scale: 0, rotate: -50 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 13 }} className="absolute inset-0 m-auto grid size-24 place-items-center rounded-full bg-ink text-white"><Check size={48} strokeWidth={3} /></motion.span>}
          </div>
          <p className="min-h-16 text-2xl font-extrabold leading-tight">{{ ready: 'Scan the code at your gym', scan: 'Checking the code', in: 'You’re in. Have a good one.' }[state]}</p>
          <p className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold"><RefreshCw size={15} />{state === 'in' ? 'One check-in a day' : 'New code every 30 seconds'}</p>
        </div>
      </PhoneFrame>
      <button type="button" disabled={state === 'scan'} onClick={() => setState(state === 'in' ? 'ready' : 'scan')} className={btn()}><QrCode size={19} />{{ ready: 'Scan to check in', scan: 'Scanning', in: 'Reset' }[state]}</button>
      <p role="status" className="sr-only">{state === 'in' ? 'Checked in, 12 metres from the gym' : ''}</p>
    </div>
  )
}
