'use client'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const FORMAT = { int: (v: number) => Math.round(v).toLocaleString('en-US'), one: (v: number) => v.toFixed(1) }

/** A number that counts to its value on first sight and again whenever it changes. Screen readers only get the final value. */
export function Num({ value, as = 'int' }: { value: number; as?: keyof typeof FORMAT }) {
  const el = useRef<HTMLSpanElement>(null)
  const seen = useInView(el, { once: true, amount: 0.5 })
  const still = useReducedMotion()
  const now = useRef<number | null>(null) // null until the first count
  const [first] = useState(() => FORMAT[as](value)) // React never touches the text again; the effect below does
  useEffect(() => {
    const set = (v: number) => { now.current = v; if (el.current) el.current.textContent = FORMAT[as](v) }
    if (still || !seen) { if (el.current) el.current.textContent = FORMAT[as](value); return }
    const run = animate(now.current ?? value * 0.35, value, { duration: now.current === null ? 1.4 : 0.55, ease: [0.2, 0.8, 0.2, 1], onUpdate: set, onComplete: () => set(value) })
    return () => run.stop()
  }, [value, seen, still, as])
  return <><span ref={el} aria-hidden="true" className="tabular-nums">{first}</span><span className="sr-only">{FORMAT[as](value)}</span></>
}
