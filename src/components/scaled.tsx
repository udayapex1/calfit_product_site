'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Fits artwork drawn at w x h pixels into whatever width it is given. */
export function Scaled({ w, h, label, className = '', children }: { w: number; h: number; label: string; className?: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(0)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setK(e.contentRect.width / w))
    ro.observe(box.current!)
    return () => ro.disconnect()
  }, [w])
  return (
    <div ref={box} role="img" aria-label={label} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: w, height: h, transform: `scale(${k})`, visibility: k ? 'visible' : 'hidden' }}>{children}</div>
    </div>
  )
}
