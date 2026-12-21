import { Flame } from 'lucide-react'
import type { ReactNode } from 'react'
import { Avatar, Cluster, Shape } from './art'
import { Logo } from './logo'
import { Phone } from './phone'
import { Scaled } from './scaled'

const Fill = ({ bg, className = '', children }: { bg: string; className?: string; children: ReactNode }) => <div className={`relative flex size-full flex-col overflow-hidden leading-normal text-ink ${className}`} style={{ background: bg }}>{children}</div>
const At = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <div className="absolute" style={{ left: x, top: y }}>{children}</div>
const Title = ({ children, size = 150, color }: { children: ReactNode; size?: number; color?: string }) => <p className="relative font-extrabold" style={{ fontSize: size, lineHeight: 0.93, letterSpacing: '-0.045em', color }}>{children}</p>
const Sub = ({ children, color }: { children: ReactNode; color?: string }) => <p className="relative text-[40px] font-semibold leading-tight" style={{ color }}>{children}</p>
const Sign = ({ color, dot }: { color?: string; dot?: string }) => <div className="relative mt-auto"><Logo size={56} color={color} dot={dot} /></div>

export const POSTERS: [name: string, art: ReactNode][] = [
  ['Launch poster: Join calfit', <Fill key="a" bg="#b7a0fb" className="p-20"><Title size={290}>JOIN<br />CALFIT</Title><At x={420} y={590}><Cluster scale={3.3} /></At><Sign dot="#ffffff" /></Fill>],
  ['Community poster: Your fitness, your people', <Fill key="b" bg="#ffbd59" className="p-20"><Title>YOUR<br />FITNESS.<br />YOUR<br />PEOPLE.</Title><At x={700} y={90}><Shape kind="bell" color="slate" size={300} rotate={14} /></At><div className="relative mt-16 grid w-[760px] grid-cols-4 gap-6">{['maya', 'priya', 'marcus', 'jo', 'nina', 'sam', 'lina', 'diego'].map((i) => <Avatar key={i} id={i} size={170} ring />)}</div><Sign /></Fill>],
  ['Streak poster: Show up, stack days', <Fill key="c" bg="#ffe24a" className="p-20"><Title size={180}>SHOW UP.<br />STACK<br />DAYS.</Title><div className="relative mt-16 grid w-full grid-cols-7 gap-4">{Array.from({ length: 21 }, (_, i) => <span key={i} className="grid h-[112px] place-items-center rounded-full" style={{ background: i < 12 ? '#12121a' : '#ffffff99', color: '#ffe24a' }}>{i < 12 && <Flame size={52} />}</span>)}</div><p className="mt-12 text-[56px] font-extrabold">Day 12. Keep it going.</p><Sign dot="#12121a" /></Fill>],
  ['Gym poster: Stronger together', <Fill key="d" bg="#12121a" className="p-20"><Title size={185} color="#fff">STRONGER<br />TOGETHER.</Title><At x={90} y={500}><Shape kind="dumbbell" color="violet" size={640} rotate={-18} /></At><At x={690} y={460}><Shape kind="ring" color="orange" size={300} rotate={16} /></At><At x={640} y={830}><Shape kind="ball" color="pink" size={190} /></At><div className="mt-auto mb-10"><Sub color="#fff">Train with your gym, not beside it.</Sub></div><Logo size={56} color="#fff" dot="#ffe24a" /></Fill>],
  ['App poster: More than a workout', <Fill key="e" bg="#a9caff" className="items-center p-20 text-center"><Title size={136}>MORE THAN<br />A WORKOUT.</Title><div className="mt-8"><Sub>Train. Share. Compete.</Sub></div><At x={150} y={620}><div style={{ transform: 'rotate(-8deg) scale(1.3)', transformOrigin: 'top left' }}><Phone screen="dashboard" /></div></At><At x={590} y={520}><div style={{ transform: 'rotate(8deg) scale(1.3)', transformOrigin: 'top left' }}><Phone screen="feed" /></div></At><div className="absolute bottom-10 left-1/2 -translate-x-1/2 rounded-full bg-white px-12 py-5"><Logo size={46} /></div></Fill>],
  ['Leaderboard poster: Your next level starts here', <Fill key="f" bg="#ffa8f5" className="p-20"><Title size={132}>YOUR NEXT<br />LEVEL STARTS<br />HERE.</Title><div className="mb-16 mt-auto grid grid-cols-3 items-end gap-6">{([['priya', 360, '2'], ['alex', 500, '1'], ['marcus', 290, '3']] as const).map(([id, h, n]) => <div key={id} className="flex flex-col items-center gap-6"><Avatar id={id} size={210} ring /><div className="flex w-full justify-center rounded-t-[60px] pt-10 text-[120px] font-extrabold" style={{ height: h, background: n === '1' ? '#ffe24a' : '#ffffff' }}>{n}</div></div>)}</div><Logo size={56} dot="#ffffff" /></Fill>],
]

export const Poster = ({ i, className }: { i: number; className?: string }) => <Scaled w={1080} h={1350} label={POSTERS[i][0]} className={className}>{POSTERS[i][1]}</Scaled>

/** Posters on a wall: scrolls sideways, and keyboard users can focus it and use the arrow keys. */
export const PosterStrip = () => (
  <div role="group" aria-label="Campaign posters" tabIndex={0} data-strip-track data-cursor="Look" className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] pb-6 pt-4 [scrollbar-color:#12121a_transparent]">
    {[3, 0, 2, 1, 5, 4].map((i) => <div key={i} className="w-[min(74vw,400px)] shrink-0 lg:w-[min(400px,42vh)] snap-center"><div data-tilt="12" className="rounded-[32px]"><Poster i={i} className="rounded-[32px]" /></div></div>)}
  </div>
)
