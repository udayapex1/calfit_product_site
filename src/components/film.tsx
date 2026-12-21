import { BadgeCheck, Bell, Check, Flame, Heart } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { num } from '@/lib/score'
import { Avatar, Shape } from './art'
import { Widgets } from './home-widgets'
import { Logo, Wordmark } from './logo'

export const FILM_SECONDS = 40
export const FILM_SUMMARY = 'It starts with one dot: you. Show up and stack days until a twelve-day streak fills the screen. The streak lives on your home screen, where one tap opens the scanner; scan the code at your gym and the day counts. Log the work as bench press sets tick off and volume climbs to 2,240 kilograms. Beat your best, from 65 to 80 kilograms, and your gym verifies it. Climb your gym’s leaderboard. Friends like your record and send a cheer. Notifications arrive for what matters, and one is switched off. Your people gather in a circle, you complete it, and the circle becomes the Calfit logo.'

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
  <div className="flex font-extrabold" style={{ fontSize: size, lineHeight: 1.16, letterSpacing: '-0.05em', clipPath: 'inset(0 -0.1em -0.1em -0.1em)', ...style }}>
    {[...children].map((c, i) => <span key={i} className="whitespace-pre" style={{ transform: `translateY(${(1 - out(at(t, from + i * 0.03, from + i * 0.03 + 0.6))) * 115}%)` }}>{c}</span>)}
  </div>
)

/** A short push out and back at time `a`, for things that react to a beat. */
const kick = (t: number, a: number, d = 0.35) => Math.sin(Math.PI * at(t, a, a + d))

/** A made-up code for the scanner: three corner squares and some noise. It does not scan to anything. */
const CODE = Array.from({ length: 169 }, (_, i) => {
  const x = i % 13, y = Math.floor(i / 13), a = Math.min(x, 12 - x), b = Math.min(y, 12 - y)
  if (a > 5 || b > 5 || (x > 6 && y > 6)) return (x * x * 3 + y * 5 + x * y * 7) % 5 < 2
  if (a === 5 || b === 5) return false
  return a === 0 || a === 4 || b === 0 || b === 4 || (a === 2 && b === 2)
})
const RECORDS = [['65', '#a9caff'], ['67.5', '#ffa8f5'], ['72.5', '#b5ebc3'], ['77.5', '#b7a0fb'], ['80', '#ffe24a']] as const
const RANKS = [['marcus', 'Marcus', '105 kg × 2', true], ['maya', 'Maya', '100 kg × 6', true], ['diego', 'Diego', '95 kg × 5', false]] as const
const NOTICES = [['Friends', 'Priya set a new record: squat, 80 kg.', 'bg-lav'], ['Gym', 'New notice: open until noon on Sunday.', 'bg-lemon'], ['Streak and badges', 'Check in today to keep your streak.', 'bg-mint'], ['Fees', 'Your membership fee is due soon.', 'bg-sky']] as const

const ARC = ['priya', 'marcus', 'jo', 'diego', 'nina', 'maya', 'sam', 'lina', 'arjun']
const PATH = 'M78.3 46.5A32 32 0 1 1 53.5 21.2'

export function Film({ t }: { t: number }) {
  const days = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((i) => t > 4 + i * 0.125).length
  const sets = [0, 1, 2, 3].filter((i) => t > 11.5 + i * 0.5).length
  const volume = [0, 1, 2, 3].reduce((a, i) => a + 560 * out(at(t, 11.5 + i * 0.5, 11.9 + i * 0.5)), 0)
  // widgets: the tap opens the scanner, the scan at the gym makes the day count
  const counted = t >= 9
  const arc = 11 + back(at(t, 9, 9.5))
  const scanned = t >= 8.5
  // records: one colour of the share card for each
  const best = [15, 15.5, 16, 16.5].filter((s) => t >= s).length
  const stamp = at(t, 16.85, 17)
  // the board: you start fourth and pass one person per beat
  const passed = [19.5, 20, 20.5].map((s) => io(at(t, s, s + 0.4)))
  const likes = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((i) => t > 23.5 + i * 0.125).length
  const off = at(t, 29.5, 29.7)
  const drop = bounce(at(t, 0.15, 1.25))

  // last act: people form the ring of the logo, then you complete it
  const stroke = io(at(t, 33.9, 34.9))
  const land = bounce(at(t, 34.7, 35.5))
  const dock = io(at(t, 35.3, 36))
  const S = 940 - 600 * dock
  const cx = 960 - 372 * dock, cy = 540 - 50 * dock
  const turn = (1 - out(at(t, 31.2, 33.4))) * -150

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

      {t < 11 && <Iris t={t} from={6} x={1735} y={845} bg="bg-page">
        <div className="absolute left-[120px] top-[300px]"><Line t={t} from={6.4} size={156}>Right on your</Line><Line t={t} from={6.6} size={156} style={{ marginTop: -24 }}>home screen.</Line></div>
        <p className="absolute left-[128px] top-[720px] text-[52px] font-bold" style={{ transform: `translateX(${(1 - out(at(t, 7, 7.7))) * -1100}px)` }}>Tap. Scan. Done for today.</p>
        <div className="film-still absolute right-[130px] top-[90px] w-[700px] rounded-[104px] bg-ink p-[20px]" style={{ '--arc': arc, transform: `translateY(${(1 - back(at(t, 6.4, 7.2))) * 1150}px) rotate(${4 - 4 * back(at(t, 6.4, 7.4))}deg) scale(${1 + 0.025 * kick(t, 9)})` } as CSSProperties}>
          <div className="absolute left-1/2 top-[44px] z-10 h-[46px] w-[170px] -translate-x-1/2 rounded-full bg-ink" />
          <div className={`relative h-[1200px] overflow-hidden rounded-[86px] px-[32px] ${t > 7.95 && t < 8.7 ? 'bg-ink' : 'bg-page'} pt-[126px]`} style={{ '--press': 1 - 0.07 * kick(t, 7.45, 0.3) } as CSSProperties}>
            <Widgets phase={counted ? 'after' : 'before'} />
            <div className="mt-[44px] flex justify-between px-[10px]">{['bg-lemon', 'bg-mint', 'bg-sky', 'bg-rose'].map((c) => <span key={c} className={`size-[118px] rounded-[36px] ${c}`} />)}</div>
            {t > 7.55 && t < 9 && <div className="absolute inset-0 bg-ink text-white" style={{ transform: `translateY(${(1 - out(at(t, 7.55, 7.95)) + io(at(t, 8.7, 9))) * 100}%)` }}>
              <p className="absolute inset-x-0 top-[150px] text-center text-[44px] font-extrabold">{scanned ? 'Checked in' : 'Scan the code at your gym'}</p>
              <div className="absolute left-[120px] top-[290px] size-[420px]" style={{ transform: `scale(${1 + 0.08 * kick(t, 8.5)})` }}>
                {['left-0 top-0 rounded-tl-[60px] border-l-[14px] border-t-[14px]', 'right-0 top-0 rounded-tr-[60px] border-r-[14px] border-t-[14px]', 'bottom-0 left-0 rounded-bl-[60px] border-b-[14px] border-l-[14px]', 'bottom-0 right-0 rounded-br-[60px] border-b-[14px] border-r-[14px]'].map((c) => <span key={c} className={`absolute size-[110px] ${scanned ? 'border-mint' : 'border-lemon'} ${c}`} />)}
                <div className="absolute inset-[56px] grid grid-cols-[repeat(13,1fr)] grid-rows-[repeat(13,1fr)] rounded-[28px] bg-white p-[24px]">{CODE.map((on, i) => <span key={i} className={on ? 'bg-ink' : ''} />)}</div>
                {!scanned && <span className="absolute inset-x-[20px] h-[10px] rounded-full bg-lemon" style={{ top: 60 + 290 * io(at(t, 7.9, 8.45)) }} />}
                {scanned && <span className="absolute inset-0 m-auto grid size-[240px] place-items-center rounded-full bg-mint text-ink" style={{ transform: `scale(${back(at(t, 8.5, 8.75))})` }}><Check size={150} strokeWidth={3} /></span>}
              </div>
            </div>}
          </div>
          {t > 6.95 && t < 7.8 && <span className="absolute left-[190px] top-[600px] size-[110px] rounded-full bg-white/80 ring-[10px] ring-white/40" style={{ transform: `translate(${(1 - out(at(t, 6.95, 7.45))) * -420}px, ${(1 - out(at(t, 6.95, 7.45))) * 420}px) scale(${(1 - 0.3 * kick(t, 7.45, 0.3)) * (1 - io(at(t, 7.6, 7.8)))})` }} />}
        </div>
      </Iris>}

      {t < 15 && <Iris t={t} from={10} x={1300} y={700} bg="bg-sky">
        <div className="absolute left-[120px] top-[120px]"><Line t={t} from={10.4} size={230}>Log the</Line><Line t={t} from={10.6} size={230} style={{ marginTop: -30 }}>work.</Line></div>
        <div className="absolute bottom-[110px] left-[120px]"><p className="text-[48px] font-bold">Volume</p><p className="text-[190px] font-extrabold leading-none tracking-[-0.05em] tabular-nums">{num(volume)} kg</p></div>
        <div className="absolute right-[120px] top-[130px] w-[780px] rounded-[80px] bg-white p-[56px]" style={{ transform: `translateY(${(1 - back(at(t, 10.5, 11.2))) * 1000}px) rotate(3deg)` }}>
          <p className="mb-[26px] text-[68px] font-extrabold tracking-tight">Bench Press</p>
          {[0, 1, 2, 3].map((i) => {
            const on = i < sets, k = back(at(t, 11.5 + i * 0.5, 11.85 + i * 0.5))
            return <div key={i} className={`mt-[18px] flex h-[132px] items-center justify-between rounded-[44px] px-[38px] text-[48px] ${on ? 'bg-mint' : 'bg-app'}`}><b>Set {i + 1}</b><span>70 kg × 8</span><span className="relative size-[76px] rounded-[24px] border-[3px] border-line"><span className="absolute -inset-[3px] grid place-items-center rounded-[24px] bg-ink text-white" style={{ transform: `scale(${k})` }}><Check size={48} strokeWidth={3} /></span></span></div>
          })}
        </div>
      </Iris>}

      {t < 19 && <Iris t={t} from={14} x={1652} y={840} bg="bg-sun">
        <div className="absolute left-[120px] top-[300px]"><Line t={t} from={14.35} size={190}>Beat</Line><Line t={t} from={14.5} size={190} style={{ marginTop: -26 }}>your best.</Line></div>
        <p className="absolute left-[130px] top-[740px] flex items-center gap-[22px] text-[56px] font-extrabold" style={{ transform: `translateX(${(1 - back(at(t, 17, 17.5))) * -1100}px)` }}><BadgeCheck size={76} className="fill-mint" />Verified by your gym.</p>
        <div className="absolute right-[190px] top-[95px] flex h-[890px] w-[712px] flex-col overflow-hidden rounded-[84px] p-[64px]" style={{ background: RECORDS[best][1], transform: `translateY(${(1 - back(at(t, 14.45, 15.1))) * 1150}px) rotate(${-4 + 1.5 * best}deg) scale(${1 + 0.05 * (kick(t, 15) + kick(t, 15.5) + kick(t, 16) + 1.6 * kick(t, 16.5))})` }}>
          <div className="absolute -right-[40px] top-[90px]"><Shape kind="ring" color="orange" size={300} rotate={14} /></div>
          <div className="absolute right-[110px] top-[240px]"><Shape kind="dumbbell" color="slate" size={280} rotate={-18 + 12 * (kick(t, 15) - kick(t, 15.5) + kick(t, 16) - kick(t, 16.5))} /></div>
          <Logo size={54} dot="#ffffff" />
          <p className="mt-auto text-[250px] font-extrabold leading-[0.9] tracking-[-0.06em] tabular-nums">{RECORDS[best][0]}</p>
          <p className="text-[76px] font-extrabold tracking-tight">kg bench press.</p>
          <p className="mt-[14px] text-[36px] font-bold">Alex Morgan · Northside Strength</p>
          {stamp > 0 && <span className="absolute left-[60px] top-[236px] flex items-center gap-[16px] rounded-full bg-ink px-[40px] py-[22px] text-[50px] font-extrabold text-white" style={{ transform: `rotate(-7deg) scale(${1 + (1 - stamp) * 2.4 - 0.08 * kick(t, 17, 0.25)})`, opacity: at(stamp, 0, 0.3) }}><BadgeCheck size={58} />Verified</span>}
        </div>
      </Iris>}

      {t < 23 && <Iris t={t} from={18} x={1250} y={390} bg="bg-rose">
        <div className="absolute left-[120px] top-[300px]"><Line t={t} from={18.35} size={164}>Climb</Line><Line t={t} from={18.5} size={164} style={{ marginTop: -26 }}>the board.</Line></div>
        <p className="absolute left-[128px] top-[740px] text-[52px] font-bold" style={{ transform: `translateX(${(1 - out(at(t, 19, 19.7))) * -900}px)` }}>Best squat at your gym.</p>
        {[...RANKS.map(([id, name, lift, ok], i) => ({ id, name, lift, ok, y: i + passed[2 - i] })), { id: 'alex', name: 'You', lift: `${t < 19.5 ? '90' : t < 20 ? '97.5' : t < 20.5 ? '102.5' : '110'} kg × 5`, ok: true, y: 3 - passed[0] - passed[1] - passed[2] }].map((r, i) => {
          const me = r.id === 'alex', hop = me ? kick(t, 19.5, 0.4) + kick(t, 20, 0.4) + kick(t, 20.5, 0.4) : 0
          return <div key={r.id} className={`absolute right-[110px] flex h-[190px] w-[880px] items-center gap-[24px] rounded-full pl-[30px] pr-[52px] ${me ? 'z-10 bg-ink text-white' : 'bg-white'}`} style={{ top: 118 + r.y * 214, transform: `translateX(${(1 - back(at(t, 18.45 + i * 0.12, 19.1 + i * 0.12))) * 1100}px) scale(${1 + 0.06 * hop + (me ? 0.05 * kick(t, 21, 0.4) : 0)})` }}>
            <span className={`grid size-[108px] shrink-0 place-items-center rounded-full text-[60px] font-extrabold tabular-nums ${me ? 'bg-lemon text-ink' : 'bg-app'}`}>{Math.round(r.y) + 1}</span>
            <Avatar id={r.id} size={124} /><span className="flex-1 text-[58px] font-extrabold tracking-tight">{r.name}</span>
            {r.ok && <BadgeCheck size={62} className="shrink-0 fill-mint text-ink" />}<span className="whitespace-nowrap text-[50px] font-extrabold tabular-nums">{r.lift}</span>
          </div>
        })}
      </Iris>}

      {t < 27 && <Iris t={t} from={22} x={1380} y={213} bg="bg-mint">
        <div className="absolute left-[120px] top-[290px]"><Line t={t} from={22.35} size={164}>Cheer each</Line><Line t={t} from={22.5} size={164} style={{ marginTop: -26 }}>other on.</Line></div>
        <div className="absolute right-[110px] top-[110px] w-[800px] rounded-[80px] bg-white p-[52px]" style={{ transform: `translateY(${(1 - back(at(t, 22.45, 23.1))) * 1100}px) rotate(-2deg)` }}>
          <div className="flex items-center gap-[28px]"><Avatar id="alex" size={128} /><p className="text-[50px] leading-tight"><b className="font-extrabold">You</b> set a new record<span className="block text-[36px] text-mute">Just now</span></p></div>
          <div className="mt-[34px] flex h-[170px] items-center rounded-[52px] bg-sun px-[44px]"><b className="flex-1 text-[52px] font-extrabold">Squat</b><BadgeCheck size={64} className="fill-mint" /><b className="ml-[18px] text-[66px] font-extrabold tracking-tight">110 kg × 5</b></div>
          <p className="mt-[34px] flex items-center gap-[20px] text-[50px] font-extrabold tabular-nums"><Heart size={70} className="fill-[#d92d4a] text-[#d92d4a]" style={{ transform: `scale(${t < 23.5 ? 1 : 1 + 0.22 * Math.abs(Math.sin((t - 23.5) * Math.PI * 4)) * (1 - at(t, 25, 25.4))})` }} />{likes} {likes === 1 ? 'like' : 'likes'}</p>
        </div>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const k = at(t, 23.5 + i * 0.19, 25 + i * 0.19); return k > 0 && k < 1 && <Heart key={i} size={64 + (i % 3) * 22} className="absolute fill-[#d92d4a] text-[#d92d4a]" style={{ left: 1560 + Math.sin(i * 2.1 + k * 5) * 70 + i * 14, top: 590 - out(k) * 560, scale: back(at(k, 0, 0.2)) * (1 - io(at(k, 0.7, 1))) }} /> })}
        {([['priya', 'Strong work! Keep it going.', 24, 700, 960], ['marcus', 'Proud of you!', 24.75, 875, 1290]] as const).map(([id, text, s, y, x]) => (
          <div key={id} className="absolute flex items-center gap-[24px] rounded-full bg-ink py-[18px] pl-[20px] pr-[56px] text-[50px] font-extrabold text-white" style={{ left: x, top: y, transformOrigin: '0% 100%', transform: `scale(${back(at(t, s, s + 0.4))}) rotate(${(1 - out(at(t, s, s + 0.6))) * -14}deg)` }}><Avatar id={id} size={110} />{text}</div>
        ))}
      </Iris>}

      {t < 32 && <Iris t={t} from={26} x={1102} y={574} bg="bg-ink">
        <div className="absolute left-[120px] top-[290px] text-white"><Line t={t} from={26.35} size={158}>Hear what</Line><Line t={t} from={26.5} size={158} style={{ marginTop: -24 }}>matters.</Line></div>
        <div className="absolute left-[126px] top-[730px] text-lemon"><Line t={t} from={29.5} size={84}>Switch off the rest.</Line></div>
        <div className="absolute left-[126px] top-[140px] text-lemon" style={{ transform: `scale(${back(at(t, 26.6, 27))}) rotate(${26 * Math.sin((t - 27) * 22) * [27, 27.5, 28, 28.5].reduce((a, s) => a + (t >= s ? Math.exp(-(t - s) * 9) : 0), 0)}deg)`, transformOrigin: '50% 10%' }}><Bell size={120} strokeWidth={2.4} className="fill-lemon" /></div>
        {NOTICES.map(([title, text, tone], i) => {
          const k = bounce(at(t, 26.65 + i * 0.5, 27.15 + i * 0.5)), last = i === 3, away = last ? at(t, 29.9, 30.5) ** 2 : 0
          return t > 26.65 + i * 0.5 && <div key={title} className={`absolute right-[110px] flex h-[190px] w-[900px] items-center gap-[36px] rounded-[64px] px-[48px] ${last && off > 0.5 ? 'bg-white/70' : tone}`} style={{ top: 118 + i * 214 - (1 - k) * 1000 + away * 700, transform: `rotate(${(1 - k) * (i % 2 ? 9 : -9) + away * 14}deg)` }}>
            <p className="flex-1 leading-tight"><b className="block text-[50px] font-extrabold tracking-tight">{title}</b><span className="text-[35px]">{text}</span></p>
            <span className={`relative h-[72px] w-[126px] shrink-0 rounded-full ${last && off > 0.5 ? 'bg-ink/40' : 'bg-ink'}`}><span className="absolute left-[9px] top-[9px] size-[54px] rounded-full bg-white" style={{ transform: `translateX(${54 * (1 - (last ? io(off) : 0))}px)` }} /></span>
          </div>
        })}
      </Iris>}

      <Iris t={t} from={31} x={1415} y={213} bg="bg-lav">
        {([['ring', 'orange', 300, 90, 90], ['ball', 'teal', 170, 1640, 120], ['block', 'mauve', 260, 1560, 740], ['ring', 'yellow', 200, 190, 790]] as const).map(([k, c, s, x, y], i) => (
          <div key={c} className="absolute" style={{ left: x, top: y + Math.sin(t * 1.3 + i * 2) * 16, transform: `scale(${back(at(t, 31.4 + i * 0.1, 32.1 + i * 0.1)) * (1 - io(at(t, 35.2, 35.8)))})` }}><Shape kind={k} color={c} size={s} rotate={i * 11} /></div>
        ))}
        <div className="absolute" style={{ left: cx - S / 2, top: cy - S * 0.52, width: S, height: S }}>
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible">
            {stroke > 0 && <path d={PATH} pathLength={1} transform="rotate(4 50 52)" fill="none" stroke="#12121a" strokeWidth="17" strokeLinecap="round" strokeDasharray="1 2" strokeDashoffset={1 - stroke} />}
          </svg>
          {ARC.map((id, i) => {
            const a = ((-7 + (287 * i) / 8 + turn) * Math.PI) / 180
            const come = back(at(t, 31.25 + i * 0.125, 31.9 + i * 0.125)), go = 1 - at(stroke, i / 10, i / 10 + 0.1)
            const d = 32 + (1 - come) * 70
            return go > 0 && <div key={id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(a) * d}%`, top: `${52 + Math.sin(a) * d}%`, scale: come * go }}><Avatar id={id} size={158} /></div>
          })}
          {land > 0 && <div className="absolute rounded-full bg-white" style={{ width: '26%', height: '26%', left: '63%', top: `${11 - (1 - land) * 95}%` }} />}
        </div>
        {t < 34.4 && <div className="absolute inset-x-0 top-[455px] flex flex-col items-center" style={{ opacity: 1 - at(t, 34, 34.3) }}><Line t={t} from={32.3} size={84} style={{ lineHeight: 1.1 }}>With your</Line><Line t={t} from={32.5} size={84} style={{ lineHeight: 1.1 }}>people.</Line></div>}
        {t > 35.95 && <div className="absolute left-[790px] top-[345px] overflow-hidden pb-[30px] pr-[30px]"><div style={{ transform: `translateX(${(1 - out(at(t, 35.95, 36.5))) * -105}%)` }}><Wordmark size={290} /></div></div>}
        <div className="absolute inset-x-0 top-[770px] flex justify-center"><Line t={t} from={36.5} size={80}>Fitness hits different together.</Line></div>
      </Iris>
    </div>
  )
}
