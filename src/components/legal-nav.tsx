'use client'
import { useEffect, useState } from 'react'

/** Contents list that marks the section being read. */
export function LegalNav({ items }: { items: [id: string, title: string][] }) {
  const [now, setNow] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setNow(e.target.id)), { rootMargin: '-25% 0px -65% 0px' })
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [items])
  return (
    <nav aria-label="On this page" className="h-fit lg:sticky lg:top-28"><ol>{items.map(([id, t]) => (
      <li key={id}><a href={`#${id}`} aria-current={now === id ? 'location' : undefined} className={`flex min-h-11 items-center rounded-full px-4 font-bold transition-[background-color,color,translate] duration-300 max-lg:-ml-4 ${now === id ? 'bg-ink text-white lg:translate-x-2' : 'text-mute hover:bg-page hover:text-ink'}`}>{t}</a></li>
    ))}</ol></nav>
  )
}
