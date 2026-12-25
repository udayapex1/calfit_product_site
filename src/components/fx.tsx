'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { InlineScript } from './inline-script'

// Decided before first paint: light motion unless the visitor, or a weak device, asks for none. The film stage is always bare.
const DECIDE = `(function(){var n=navigator,c=n.connection||{};if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!c.saveData&&(n.hardwareConcurrency||4)>2&&location.pathname!=='/film')document.documentElement.dataset.fx='on'})()`
export const FxGate = () => <InlineScript html={DECIDE} />

const on = () => document.documentElement.dataset.fx === 'on'

/** The header stepping aside on the way down, and quiet scroll motion rebuilt for each page. Scrolling itself stays native. */
export function Fx() {
  const path = usePathname()

  useEffect(() => {
    if (!on()) return
    let last = scrollY
    const scroll = () => {
      const d = scrollY - last
      if (Math.abs(d) < 8) return
      document.documentElement.dataset.nav = d > 0 && scrollY > 500 ? 'down' : 'up'
      last = scrollY
    }
    addEventListener('scroll', scroll, { passive: true })
    return () => removeEventListener('scroll', scroll)
  }, [])

  useEffect(() => {
    if (!on()) return
    let undo = () => {}, gone = false
    import('@/lib/fx-engine').then(async (m) => {
      await document.fonts.ready
      const main = document.getElementById('main')
      if (!gone && main) undo = m.choreograph(main, false)
    })
    return () => { gone = true; undo() }
  }, [path])

  return null
}
