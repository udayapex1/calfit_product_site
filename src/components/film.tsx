import { Check, Flame } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { num } from '@/lib/score'
import { Avatar, Shape } from './art'
import { Wordmark } from './logo'

export const FILM_SECONDS = 22
export const FILM_SUMMARY = 'It starts with one dot: you. Show up and stack days until a twelve-day streak fills the screen. Log the work as bench press sets tick off and volume climbs to 2,240 kilograms. Climb the board. Your people gather in a circle, you complete it, and the circle becomes the Calfit logo.'

// The soundtrack (scripts/make-music.py) is cued to these times: one beat is 0.5 s.
// Every frame is a pure function of time, so the film can be scrubbed in the page and rendered to MP4.
const at = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)))
const out = (x: number) => 1 - (1 - x) ** 4
const io = (x: number) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2)
const back = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2)
const bounce = (x: number) => {
  const n = 7.5625, d = 2.75
  if (x < 1 / d) return n * x * x
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375
  return n * (x -= 2.625 / d) * x + 0.984375
}

/** A scene revealed by a circle growing from (x, y). */
const Iris = ({ t, from, x, y, bg, children }: { t: number; from: number; x: number; y: number; bg: string; children?: ReactNode }) => {
  const k = io(at(t, from, from + 0.75))
  return k === 0 ? null : <div className={`absolute inset-0 overflow-hidden ${bg}`} style={{ clipPath: k === 1 ? undefined : `circle(${k * 2250}px at ${x}px ${y}px)` }}>{children}</div>
}
const Line = ({ t, from, children, size = 210, style }: { t: number; from: number; children: string; size?: number; style?: CSSProperties }) => (
  <div className="flex overflow-hidden font-extrabold" style={{ fontSize: size, lineHeight: 1.16, letterSpacing: '-0.05em', ...style }}>
    {[...children].map((c, i) => <span key={i} className="whitespace-pre" style={{ transform: `translateY(${(1 - out(at(t, from + i * 0.03, from + i * 0.03 + 0.6))) * 115}%)` }}>{c}</span>)}
  </div>
)

const ARC = ['priya', 'marcus', 'jo', 'diego', 'nina', 'maya', 'sam', 'lina', 'arjun']
const PATH = 'M78.3 46.5A32 32 0 1 1 53.5 21.2'

export function Film({ t }: { t: number }) {
  const days = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((i) => t > 4 + i * 0.125).length
  const sets = [0, 1, 2, 3].filter((i) => t > 7.5 + i * 0.5).length
  const volume = [0, 1, 2, 3].reduce((a, i) => a + 560 * out(at(t, 7.5 + i * 0.5, 7.9 + i * 0.5)), 0)
  const drop = bounce(at(t, 0.15, 1.25))

  // last act: people form the ring of the logo, then you complete it
  const stroke = io(at(t, 15.9, 16.9))
  const land = bounce(at(t, 16.7, 17.5))
  const dock = io(at(t, 17.3, 18))
  const S = 940 - 600 * dock
  const cx = 960 - 372 * dock, cy = 540 - 50 * dock
  const turn = (1 - out(at(t, 13.2, 15.4))) * -150

  return (
    <div className="relative h-[1080px] w-[1920px] overflow-hidden bg-ink text-ink">
      {t < 3.2 && <>
        <div className="absolute size-[150px] rounded-full bg-lemon" style={{ left: 885, top: -160 + drop * 560, transform: `scale(${1 - 0.12 * Math.sin(Math.PI * at(t, 0.5, 0.75))})` }} />
        <div className="absolute inset-x-0 top-[640px] flex justify-center text-white"><Line t={t} from={1.1} size={130}>It starts with you.</Line></div>
      </>}

      {t < 7.2 && <Iris t={t} from={2.5} x={960} y={475} bg="bg-lemon">
        <div className="absolute left-[120px] top-[110px]"><Line t={t} from={2.9} size={250}>Show up.</Line><Line t={t} from={3.4} size={250} style={{ marginTop: -30 }}>Stack days.</Line></div>
        <div className="absolute inset-x-[120px] bottom-[120px] flex items-end gap-[18px]">
          {Array.from({ length: 12 }, (_, i) => {
            const k = back(at(t, 4 + i * 0.125, 4.35 + i * 0.125))
            return <span key={i} className="relative grid h-[230px] flex-1 place-items-center overflow-hidden rounded-full bg-white/60"><span className="absolute inset-0 grid place-items-center rounded-full bg-ink text-lemon" style={{ transform: `scale(${k})` }}><Flame size={66} /></span></span>
          })}
        </div>
        <p className="absolute right-[120px] top-[130px] text-right text-[60px] font-extrabold tabular-nums">Day {Math.max(1, days)}</p>
      </Iris>}

      {t < 10.9 && <Iris t={t} from={6} x={1735} y={845} bg="bg-sky">
        <div className="absolute left-[120px] top-[120px]"><Line t={t} from={6.4} size={230}>Log the</Line><Line t={t} from={6.6} size={230} style={{ marginTop: -30 }}>work.</Line></div>
        <div className="absolute bottom-[110px] left-[120px]"><p className="text-[48px] font-bold">Volume</p><p className="text-[190px] font-extrabold leading-none tracking-[-0.05em] tabular-nums">{num(volume)} kg</p></div>
        <div className="absolute right-[120px] top-[130px] w-[780px] rounded-[80px] bg-white p-[56px]" style={{ transform: `translateY(${(1 - back(at(t, 6.5, 7.2))) * 1000}px) rotate(3deg)` }}>
          <p className="mb-[26px] text-[68px] font-extrabold tracking-tight">Bench Press</p>
          {[0, 1, 2, 3].map((i) => {
            const on = i < sets, k = back(at(t, 7.5 + i * 0.5, 7.85 + i * 0.5))
            return <div key={i} className={`mt-[18px] flex h-[132px] items-center justify-between rounded-[44px] px-[38px] text-[48px] ${on ? 'bg-mint' : 'bg-app'}`}><b>Set {i + 1}</b><span>70 kg × 8</span><span className="relative size-[76px] rounded-[24px] border-[3px] border-line"><span className="absolute -inset-[3px] grid place-items-center rounded-[24px] bg-ink text-white" style={{ transform: `scale(${k})` }}><Check size={48} strokeWidth={3} /></span></span></div>
          })}
        </div>
      </Iris>}

      {t < 13.8 && <Iris t={t} from={10} x={1660} y={850} bg="bg-rose">
        <div className="absolute left-[120px] top-[110px]"><Line t={t} from={10.3} size={200}>Climb</Line><Line t={t} from={10.5} size={200} style={{ marginTop: -30 }}>the board.</Line></div>
        {([['priya', 1070, 330, 10.75, '2'], ['marcus', 1590, 230, 10.5, '3'], ['alex', 1330, 560, 11.25, '1']] as const).map(([id, x, h, s, n]) => {
          const k = out(at(t, s, s + 0.9))
          return <div key={id} className="absolute bottom-0 w-[250px]" style={{ left: x, transform: `translateY(${(1 - k) * (h + 260)}px)` }}>
            <div className="flex justify-center" style={{ transform: `translateY(${-34 * Math.abs(Math.sin(at(t, s + 0.7, s + 1.5) * Math.PI * 2)) * (1 - at(t, s + 0.7, s + 1.5))}px)` }}><Avatar id={id} size={200} ring /></div>
            <div className={`mt-[22px] flex justify-center rounded-t-[64px] pt-[26px] text-[130px] font-extrabold leading-none ${n === '1' ? 'bg-lemon' : 'bg-white'}`} style={{ height: h }}>{n}</div>
          </div>
        })}
      </Iris>}

      <Iris t={t} from={13} x={1415} y={420} bg="bg-lav">
        {([['ring', 'orange', 300, 90, 90], ['ball', 'teal', 170, 1640, 120], ['block', 'mauve', 260, 1560, 740], ['ring', 'yellow', 200, 190, 790]] as const).map(([k, c, s, x, y], i) => (
          <div key={c} className="absolute" style={{ left: x, top: y + Math.sin(t * 1.3 + i * 2) * 16, transform: `scale(${back(at(t, 13.4 + i * 0.1, 14.1 + i * 0.1)) * (1 - io(at(t, 17.2, 17.8)))})` }}><Shape kind={k} color={c} size={s} rotate={i * 11} /></div>
        ))}
        <div className="absolute" style={{ left: cx - S / 2, top: cy - S * 0.52, width: S, height: S }}>
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible">
            {stroke > 0 && <path d={PATH} pathLength={1} transform="rotate(4 50 52)" fill="none" stroke="#12121a" strokeWidth="17" strokeLinecap="round" strokeDasharray="1 2" strokeDashoffset={1 - stroke} />}
          </svg>
          {ARC.map((id, i) => {
            const a = ((-7 + (287 * i) / 8 + turn) * Math.PI) / 180
            const come = back(at(t, 13.25 + i * 0.125, 13.9 + i * 0.125)), go = 1 - at(stroke, i / 10, i / 10 + 0.1)
            const d = 32 + (1 - come) * 70
            return go > 0 && <div key={id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(a) * d}%`, top: `${52 + Math.sin(a) * d}%`, scale: come * go }}><Avatar id={id} size={158} /></div>
          })}
          {land > 0 && <div className="absolute rounded-full bg-white" style={{ width: '26%', height: '26%', left: '63%', top: `${11 - (1 - land) * 95}%` }} />}
        </div>
        {t < 16.4 && <div className="absolute inset-x-0 top-[455px] flex flex-col items-center" style={{ opacity: 1 - at(t, 16, 16.3) }}><Line t={t} from={14.3} size={84} style={{ lineHeight: 1.1 }}>With your</Line><Line t={t} from={14.5} size={84} style={{ lineHeight: 1.1 }}>people.</Line></div>}
        {t > 17.95 && <div className="absolute left-[790px] top-[345px] overflow-hidden pb-[30px] pr-[30px]"><div style={{ transform: `translateX(${(1 - out(at(t, 17.95, 18.5))) * -105}%)` }}><Wordmark size={290} /></div></div>}
        <div className="absolute inset-x-0 top-[770px] flex justify-center"><Line t={t} from={18.5} size={80}>Fitness hits different together.</Line></div>
      </Iris>
    </div>
  )
}
