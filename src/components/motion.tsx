'use client'
import { motion, MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

export const Motion = ({ children }: { children: ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>

/** Moves into place on scroll. Never hides content, so the page reads fine without JavaScript. */
export const Rise = ({ children, className, delay = 0, y = 56 }: { children: ReactNode; className?: string; delay?: number; y?: number }) => (
  <motion.div className={className} initial={{ y }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ type: 'spring', stiffness: 90, damping: 17, delay }}>{children}</motion.div>
)
