'use client'
import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

/** Contents list that marks the section being read. A closed menu on small screens, a sticky list on wide ones. */
export function LegalNav({ items }: { items: [id: string, title: string][] }) {
  const [now, setNow] = useState('')
  const menu = useRef<HTMLDetailsElement>(null), list = useRef<HTMLElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setNow(e.target.id)), { rootMargin: '-25% 0px -65% 0px' })
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [items])
  useEffect(() => { // keep the current line in view when the list itself scrolls
    const box = list.current, a = box?.querySelector<HTMLElement>('[aria-current]')
    if (box && a) box.scrollTop = a.offsetTop - box.clientHeight / 2
  }, [now])
  const links = <ol>{items.map(([id, t]) => (
    <li key={id}><a href={`#${id}`} onClick={() => menu.current?.removeAttribute('open')} aria-current={now === id ? 'location' : undefined} className={`flex min-h-11 items-center rounded-[22px] px-4 py-2 font-bold leading-tight transition-colors duration-200 lg:min-h-10 ${now === id ? 'bg-ink text-white' : 'text-mute hover:bg-page hover:text-ink'}`}>{t}</a></li>
  ))}</ol>
  return (
    <>
      <details ref={menu} className="group rounded-[28px] bg-page p-2 lg:hidden"><summary className="flex min-h-12 list-none items-center justify-between px-4 text-lg font-extrabold [&::-webkit-details-marker]:hidden">On this page<ChevronDown aria-hidden="true" className="transition-transform group-open:rotate-180" /></summary><nav aria-label="On this page">{links}</nav></details>
      <nav ref={list} aria-label="On this page" className="relative h-fit max-h-[calc(100svh-220px)] overflow-y-auto overscroll-contain max-lg:hidden lg:sticky lg:top-24">{links}</nav>
    </>
  )
}
