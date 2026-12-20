/**
 * Mark: an open ring (the club) with one dot completing it (you).
 * The logo-* classes are hooks for the motion in globals.css. Add `logo-loop` for a loading spinner.
 */
export function Mark({ size = 36, color = '#12121a', dot = '#9a7cf5', className }: { size?: number | string; color?: string; dot?: string; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Calfit mark" className={`logo-mark shrink-0 overflow-visible ${className ?? ''}`}>
      <g className="logo-turn">
        <path className="logo-line" pathLength={1} d="M78.3 46.5A32 32 0 1 1 53.5 21.2" transform="rotate(4 50 52)" fill="none" stroke={color} strokeWidth="17" strokeLinecap="round" />
        <circle className="logo-dot" cx="76" cy="24" r="13" fill={dot} />
      </g>
    </svg>
  )
}

export function Wordmark({ size = 28, color = "#12121a" }: { size?: number | string; color?: string }) {
  return <span className="whitespace-nowrap font-extrabold leading-none" style={{ fontSize: size, color, letterSpacing: '-0.045em' }}>calfit</span>
}

type LogoProps = { size?: number | string; color?: string; dot?: string }

export const Logo = ({ size = 26, color = '#12121a', dot }: LogoProps) => (
  <span className="inline-flex items-center gap-[.26em]" style={{ fontSize: size }}><Mark size="1.275em" color={color} dot={dot} /><Wordmark size="1em" color={color} /></span>
)

/** The logo building itself, once, on mount: dot, ring, shift, wordmark. Ends on exactly the same lockup as Logo. */
export const LogoPlay = ({ size = 72, color = '#12121a', dot }: LogoProps) => (
  <span role="img" aria-label="Calfit" className="logo-play inline-flex items-center gap-[.26em]" style={{ fontSize: size }}>
    <Mark size="1.275em" color={color} dot={dot} />
    <span className="logo-word whitespace-nowrap font-extrabold leading-none" style={{ color, letterSpacing: '-0.045em' }}><span>cal</span><span>f</span><span>i</span><span>t</span></span>
  </span>
)

/** Looping mark for anything that makes people wait. */
export const Loader = ({ size = 96, label = 'Loading' }: { size?: number; label?: string }) => (
  <span role="status" className="inline-grid"><Mark size={size} dot="#ffffff" className="logo-loop" /><span className="sr-only">{label}</span></span>
)

export function Emblem({ size = 220, fg = '#12121a', bg = '#ffe24a' }: { size?: number; fg?: string; bg?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Calfit emblem">
      <circle cx="100" cy="100" r="98" fill={bg} />
      <circle cx="100" cy="100" r="92" fill="none" stroke={fg} strokeWidth="1.5" />
      <circle cx="100" cy="100" r="62" fill="none" stroke={fg} strokeWidth="1.5" />
      <path id="emb-top" d="M23 100a77 77 0 0 1 154 0" fill="none" />
      <path id="emb-bot" d="M14 100a86 86 0 0 0 172 0" fill="none" />
      <g fill={fg} fontFamily="Urbanist Variable, sans-serif" fontWeight="800" textAnchor="middle">
        <text fontSize="19" letterSpacing="5"><textPath href="#emb-top" startOffset="50%">CALFIT</textPath></text>
        <text fontSize="10" letterSpacing="2.5"><textPath href="#emb-bot" startOffset="50%">TRAIN · SHARE · COMPETE</textPath></text>
      </g>
      <circle cx="21" cy="100" r="3" fill={fg} /><circle cx="179" cy="100" r="3" fill={fg} />
      <g transform="translate(55 53) scale(.9)">
        <path d="M78.3 46.5A32 32 0 1 1 53.5 21.2" transform="rotate(4 50 52)" fill="none" stroke={fg} strokeWidth="17" strokeLinecap="round" />
        <circle cx="76" cy="24" r="13" fill={fg} />
      </g>
    </svg>
  )
}

export const AppIcon = ({ size = 160, bg = '#b7a0fb', fg = '#12121a', dot = '#ffffff' }: { size?: number; bg?: string; fg?: string; dot?: string }) => (
  <span className="grid place-items-center" style={{ width: size, height: size, background: bg, borderRadius: size * 0.23 }}><Mark size={size * 0.72} color={fg} dot={dot} /></span>
)
