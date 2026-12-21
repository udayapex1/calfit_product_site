/**
 * Page title whose letters fall in and land. Pure CSS, so it needs no script and is in the first paint.
 * Break lines with \n. Screen readers get the plain sentence from the label.
 */
export function Headline({ text, className = '' }: { text: string; className?: string }) {
  let n = 0
  return (
    <h1 aria-label={text.replace(/\n/g, ' ')} className={`display ${className}`}>
      {text.split('\n').map((line, l) => (
        <span key={l} aria-hidden="true" className="block">
          {line.split(' ').map((word, w) => (
            <span key={w}>{w > 0 && ' '}<span className="inline-block whitespace-nowrap">{[...word].map((c, i) => <span key={i} className="ch" style={{ '--i': n++, '--r': `${((n * 47) % 50) - 25}deg` } as React.CSSProperties}>{c}</span>)}</span></span>
          ))}
        </span>
      ))}
    </h1>
  )
}
