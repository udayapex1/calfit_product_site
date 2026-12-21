'use client'
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Film, FILM_SECONDS } from '@/components/film'

/** Bare 1920 x 1080 stage. scripts/render-film.mjs calls window.seek(seconds) up to window.seconds and captures each frame. */
export function Stage() {
  const [t, setT] = useState(0)
  useEffect(() => { Object.assign(window, { seconds: FILM_SECONDS, seek: (x: number) => flushSync(() => setT(x)) }) }, [])
  return <Film t={t} />
}
