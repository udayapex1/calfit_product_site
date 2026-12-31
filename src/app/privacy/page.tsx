import { Building2, EyeOff, KeyRound, MapPin, Timer, Trash2 } from 'lucide-react'
import type { Metadata } from 'next'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { Legal } from '@/components/legal'
import { inline, Markdown, parts } from '@/lib/markdown'

export const metadata: Metadata = { title: 'Privacy Policy', description: 'What information the CALFIT app and gym dashboard collect, why, who can see it, how long we keep it, and what you can do about it.' }

// The policy itself is src/content/privacy.md. Edit it there; this page only lays it out.
const { lead, sections } = parts(readFileSync(join(process.cwd(), 'src/content/privacy.md'), 'utf8'))
const [short, ...rest] = sections
const goto = Object.fromEntries(rest.map((s) => [s.title.split('.')[0], s.id]))
const date = lead.match(/Last updated: ([^*]+)/)![0]
const intro = lead.split('\n').filter((l) => l && !/^#|^\*\*Last/.test(l)).join('\n\n')
const points = short.body.split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2))
// one icon and tone per point of "In short", in order
const TILES = [[KeyRound, 'bg-white'], [MapPin, 'bg-ink text-white'], [Timer, 'bg-lav'], [Building2, 'bg-lav'], [EyeOff, 'bg-white'], [Trash2, 'bg-ink text-white']] as const

export default function Privacy() {
  return (
    <Legal bg="bg-pale" title="Privacy Policy" date={date} intro={<Markdown text={intro} goto={goto} />} sections={rest.map((s) => [s.id, s.title, <Markdown key={s.id} text={s.body} goto={goto} />])}
      extra={
        <section id={short.id} className="mt-14 lg:mt-20">
          <h2 className="display text-[clamp(2.25rem,4.5vw,4rem)]">{short.title}</h2>
          <ul className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{points.map((p, i) => {
            const [Icon, tone] = TILES[i % TILES.length]
            return <li key={p} className={`flex flex-col justify-between gap-10 rounded-[36px] p-7 text-lg leading-normal lg:min-h-72 ${tone}`}><Icon size={40} strokeWidth={2} aria-hidden="true" /><p>{inline(p, goto)}</p></li>
          })}</ul>
        </section>
      } />
  )
}
