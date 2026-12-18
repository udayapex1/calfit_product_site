'use client'
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Film } from '@/components/film'

/** Bare 1920 x 1080 stage. scripts/render-film.mjs calls window.seek(seconds) and captures each frame. */
export function Stage() {
  const [t, setT] = useState(0)
  useEffect(() => { (window as unknown as { seek: (t: number) => void }).seek = (x) => flushSync(() => setT(x)) }, [])
  return <Film t={t} />
}
