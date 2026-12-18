'use client'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Avatar } from './art'

const ARC = ['priya', 'marcus', 'jo', 'diego', 'nina', 'maya', 'sam', 'lina', 'arjun']

/** Nine members form the open ring of the logo. Scrolling rolls the dot, you, into the gap. */
export function Ring() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 0.68'] })
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 18 })
  const rotate = useTransform(p, [0, 1], [-140, 0])
  const upright = useTransform(rotate, (r) => -r)
  const x = useTransform(p, [0.35, 1], ['170%', '0%'])
  const y = useTransform(p, [0.35, 1], ['-190%', '0%'])
  return (
    <div ref={ref} aria-hidden="true" className="relative aspect-square w-full max-w-[520px]">
      <motion.div className="absolute inset-0" style={{ rotate, transformOrigin: '50% 52%' }}>
        {ARC.map((id, i) => {
          const a = ((-7 + (287 * i) / 8) * Math.PI) / 180
          return <div key={id} className="absolute size-[17%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${(50 + Math.cos(a) * 34).toFixed(3)}%`, top: `${(52 + Math.sin(a) * 34).toFixed(3)}%` }}><motion.div className="size-full [&>svg]:size-full" style={{ rotate: upright }}><Avatar id={id} size={90} ring /></motion.div></div>
        })}
      </motion.div>
      <motion.div className="absolute left-[66%] top-[9%] size-[26%] rounded-full bg-ink" style={{ x, y }} />
    </div>
  )
}
