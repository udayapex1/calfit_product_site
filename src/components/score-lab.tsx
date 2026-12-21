'use client'
import { motion } from 'framer-motion'
import { useState, type CSSProperties } from 'react'
import { METRICS, rivals, scoreOf } from '@/lib/score'
import { Avatar } from './art'
import { Num } from './num'

const PRESETS = [
  ['Only shows up', [100, 10, 10, 30, 5, 5]],
  ['Only lifts heavy', [35, 70, 100, 40, 5, 30]],
  ['Newcomer, improving', [90, 85, 35, 75, 70, 98]],
] as const

/** The app's real scoring formula, with sliders. */
export function ScoreLab() {
  const [v, setV] = useState<number[]>([...PRESETS[2][1]])
  const score = scoreOf(v)
  const rows = [...rivals, { id: 'alex', name: 'You', score }].sort((a, b) => b.score - a.score)
  const rank = rows.findIndex((r) => r.id === 'alex') + 1
  return (
    <div data-land className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
      <div className="rounded-[40px] bg-white p-6 sm:p-10">
        <div role="group" aria-label="Example members" className="flex flex-wrap gap-2">
          {PRESETS.map(([name, vals]) => { const on = vals.every((x, i) => x === v[i]); return <button key={name} type="button" aria-pressed={on} onClick={() => setV([...vals])} className={`min-h-11 rounded-full px-5 font-bold transition ${on ? 'bg-ink text-white' : 'bg-app hover:bg-page'}`}>{name}</button> })}
        </div>
        <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {METRICS.map((m, i) => (
            <label key={m.label} className="block">
              <span className="flex justify-between gap-2 text-lg font-extrabold"><span>{m.label}</span><span className="tabular-nums">{m.weight}%</span></span>
              <span className="block text-sm text-mute">{m.note}</span>
              <input type="range" min={0} max={100} value={v[i]} onChange={(e) => setV(v.map((x, j) => (j === i ? +e.target.value : x)))} className="slider mt-2" style={{ '--v': `${v[i]}%` } as CSSProperties} />
            </label>
          ))}
        </div>
      </div>
      <div data-tilt="4" className="on-ink flex flex-col rounded-[40px] bg-ink p-6 text-white sm:p-8">
        <p className="font-bold text-white/75">Calfit Score</p>
        <p className="display text-[7.5rem] tabular-nums text-lemon"><Num value={score} as="one" /></p>
        <p role="status" className="mt-2 text-lg font-bold">#{rank} of {rows.length} at Northside Strength</p>
        <ol className="mt-6 space-y-2">
          {rows.map((r, i) => (
            <motion.li layout key={r.id} transition={{ type: 'spring', stiffness: 260, damping: 26 }} className={`flex items-center gap-3 rounded-full p-1.5 pr-5 ${r.id === 'alex' ? 'bg-lemon text-ink' : 'bg-white/10'}`}>
              <span className="w-7 text-center font-extrabold">{i + 1}</span><Avatar id={r.id} size={38} /><span className="flex-1 truncate font-bold">{r.name}</span><strong className="tabular-nums">{r.score.toFixed(1)}</strong>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  )
}
