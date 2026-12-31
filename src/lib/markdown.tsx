import Link from 'next/link'
import type { ReactNode } from 'react'

/** Just enough Markdown for our legal pages: headings, paragraphs, lists, tables and bold. Emails and "section 9" become links. */
export interface Part { id: string; title: string; body: string }

export const slug = (title: string) => title.replace(/^\d+\.\s*/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** Splits a document into what comes before the first "## " and the sections after it. */
export function parts(md: string): { lead: string; sections: Part[] } {
  const [lead, ...rest] = md.replace(/^---$/gm, '').split(/^## /m)
  return { lead, sections: rest.map((s) => { const n = s.indexOf('\n'), title = s.slice(0, n).trim(); return { id: slug(title), title, body: s.slice(n) } }) }
}

const LINKS = /([\w.]+@[\w.]+\w|calfit\.callora\.co\.in\/delete-account|\bsection \d+)/
/** `goto` maps a section number to its id. */
export function inline(text: string, goto: Record<string, string> = {}): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/).map((bold, i) => {
    const bits = bold.split(LINKS).map((x, k) => {
      if (!(k % 2)) return x
      if (x.includes('@')) return <a key={k} href={`mailto:${x}`}>{x}</a>
      if (x.includes('/')) return <Link key={k} href="/delete-account">{x}</Link>
      const id = goto[x.slice(8)]
      return id ? <a key={k} href={`#${id}`}>{x}</a> : x
    })
    return i % 2 ? <strong key={i}>{bits}</strong> : <span key={i}>{bits}</span>
  })
}

const cells = (row: string) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())

export function Markdown({ text, goto }: { text: string; goto?: Record<string, string> }) {
  const lines = text.split('\n'), out: ReactNode[] = []
  for (let i = 0; i < lines.length;) {
    const take = (ok: (l: string) => boolean) => { const got: string[] = []; while (i < lines.length && ok(lines[i])) got.push(lines[i++]); return got }
    const line = lines[i], key = i
    if (!line.trim()) i++
    else if (line.startsWith('### ')) { out.push(<h3 key={key}>{line.slice(4)}</h3>); i++ }
    else if (line.startsWith('- ')) out.push(<ul key={key}>{take((l) => l.startsWith('- ')).map((l) => <li key={l}>{inline(l.slice(2), goto)}</li>)}</ul>)
    else if (line.startsWith('|')) {
      const [head, , ...rows] = take((l) => l.startsWith('|')).map(cells)
      // on small screens each row becomes a card, with the column name above each value
      out.push(
        <table key={key} role="table">
          <thead role="rowgroup"><tr role="row">{head.map((h) => <th key={h} role="columnheader" scope="col">{h}</th>)}</tr></thead>
          <tbody role="rowgroup">{rows.map((r) => <tr key={r[0]} role="row">{r.map((c, k) => k ? <td key={k} role="cell" data-label={head[k]}>{inline(c, goto)}</td> : <th key={k} role="rowheader" scope="row">{inline(c, goto)}</th>)}</tr>)}</tbody>
        </table>)
    } else out.push(<p key={key}>{take((l) => !!l.trim() && !/^(- |\||### )/.test(l)).flatMap((l, k) => [k ? <br key={'b' + k} /> : null, <span key={k}>{inline(l, goto)}</span>])}</p>)
  }
  return <>{out}</>
}
