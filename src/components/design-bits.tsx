'use client'
import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { LogoPlay } from './logo'
import { btn } from './ui'

// The app's colours, from calfit-code/src/kit.tsx
const COLORS = [['Ink', '#1B1826', 2.4, true], ['Lavender', '#B7A0FB', 2.2], ['Violet', '#6A48DD', 1.1, true], ['Pale', '#D9CCFD', 1.4], ['Soft', '#F0EBF8', 1.4], ['Cream', '#FBF9F5', 1.2]] as const

/** Bars are sized by how much of the product each colour covers. Click to copy. */
export function Palette() {
  const [copied, setCopied] = useState('')
  const copy = async (hex: string) => { try { await navigator.clipboard.writeText(hex); setCopied(hex) } catch { setCopied('') } }
  return (
    <div>
      <div data-land data-cursor="Copy" className="flex flex-col gap-2 lg:h-[420px] lg:flex-row">{COLORS.map(([name, hex, grow, dark]) => (
        <button key={hex} type="button" onClick={() => copy(hex)} aria-label={`Copy ${name}, ${hex}`} style={{ background: hex, flexGrow: grow }} className={`flex min-h-20 basis-0 items-end justify-between gap-2 rounded-[28px] p-5 text-left transition-[flex-grow] duration-500 lg:flex-col lg:items-start lg:justify-end lg:hover:grow-[3.4] ${dark ? 'text-white' : ''} ${name === 'Cream' ? 'border-2 border-line' : ''}`}>
          <span className="text-xl font-extrabold">{name}</span><span className="font-bold tabular-nums">{copied === hex ? 'Copied' : hex}</span>
        </button>
      ))}</div>
      <p role="status" className="sr-only">{copied && `${copied} copied`}</p>
    </div>
  )
}

/** The mark, drawn over its construction grid. */
export function MarkBuild() {
  const [n, setN] = useState(0)
  return (
    <div className="relative">
      <svg key={n} viewBox="0 0 100 100" role="img" aria-label="The Calfit mark: an open ring with a dot completing it" className="w-full overflow-visible">
        <g fill="none" stroke="#1b1826" strokeOpacity=".28" strokeWidth=".35"><circle cx="50" cy="52" r="40.5" /><circle cx="50" cy="52" r="23.5" /><circle cx="50" cy="52" r="32" strokeDasharray="1.2 1.2" /><path d="M50 2v96M2 52h96M50 52 86 13" /></g>
        <motion.path d="M78.3 46.5A32 32 0 1 1 53.5 21.2" transform="rotate(4 50 52)" fill="none" stroke="#1b1826" strokeWidth="17" strokeLinecap="round" initial={{ pathLength: 0, pathSpacing: 2 }} animate={{ pathLength: 1, pathSpacing: 2 }} transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }} />
        <motion.circle cx="76" cy="24" r="13" fill="#fff" initial={{ y: -90 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 13, delay: 1 }} />
      </svg>
      <button type="button" onClick={() => setN(n + 1)} className={btn('light', true) + ' mt-4'}><RotateCcw size={16} />Replay</button>
    </div>
  )
}

/** The logo animation, played when it scrolls into view and again on request. */
export function LogoStage() {
  const [n, setN] = useState(0)
  return (
    <div className="relative grid min-h-80 place-items-center overflow-hidden rounded-[36px] bg-page">
      <motion.div className="grid min-h-48 place-items-center" onViewportEnter={() => setN((x) => x || 1)} viewport={{ once: true, amount: 0.8 }}>
        <div key={n} className={n ? '' : 'invisible'}><LogoPlay size="clamp(3.25rem, 8vw, 6rem)" dot="#ffffff" /></div>
      </motion.div>
      <button type="button" onClick={() => setN(n + 1)} className={btn('light', true) + ' absolute bottom-4 right-4'}><RotateCcw size={16} />Replay</button>
    </div>
  )
}
