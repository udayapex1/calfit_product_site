import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

const BTN = {
  ink: 'bg-ink text-white [--fill:#6a48dd] [--on-fill:#1b1826]',
  light: 'bg-white text-ink [--fill:#1b1826] [--on-fill:#fff]',
  lav: 'bg-lav text-ink [--fill:#fff] [--on-fill:#1b1826]',
  outline: 'border-2 border-ink/25 hover:border-ink [--fill:#1b1826] [--on-fill:#fff]',
}
export type Variant = keyof typeof BTN
export const btn = (variant: Variant = 'ink', sm = false) =>
  `btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition duration-200 active:scale-[.97] ${sm ? 'min-h-11 px-5 text-sm' : 'min-h-14 px-7 text-lg'} ${BTN[variant]}`

/** Link styled as a button. The demo is a static file, so it uses a plain anchor. */
export function LinkBtn({ href, variant, sm, className = '', ...p }: Omit<ComponentProps<'a'>, 'href' | 'ref'> & { href: string; variant?: Variant; sm?: boolean }) {
  const cls = `${btn(variant, sm)} ${className}`
  return /^\/(?!demo\.html|film\/|app(\/|$))/.test(href) ? <Link href={href} className={cls} {...p} /> : <a href={href} className={cls} {...p} />
}

export const Tag = ({ children, className = 'bg-white/60' }: { children: ReactNode; className?: string }) => (
  <span className={`inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-bold ${className}`}>{children}</span>
)

export const Meter = ({ value, label, className = 'bg-ink', track = 'bg-ink/12' }: { value: number; label: string; className?: string; track?: string }) => (
  <div role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100} className={`h-3 overflow-hidden rounded-full ${track}`}>
    <div className={`h-full origin-left rounded-full transition-transform duration-700 ease-out ${className}`} style={{ transform: `translateX(${Math.min(100, value) - 100}%)` }} />
  </div>
)
