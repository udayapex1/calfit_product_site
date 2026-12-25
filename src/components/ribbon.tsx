import { Mark } from './logo'

/** Band of large type that travels sideways with the scroll. It never moves on its own, so it needs no pause button. */
export const Ribbon = ({ words, className, dot = '#b7a0fb', back }: { words: string[]; className: string; dot?: string; back?: boolean }) => (
  <div aria-hidden="true" className={`overflow-hidden py-[clamp(1rem,2.2vw,2rem)] ${className}`}>
    <div data-ribbon={back ? 'back' : ''} className="display flex w-max items-center gap-[.35em] whitespace-nowrap text-[clamp(3rem,8.5vw,8rem)]">
      {[0, 1, 2].flatMap((k) => words.map((w) => <span key={k + w} className="flex items-center gap-[.35em]">{w}<span data-ribbon-mark className="inline-flex"><Mark size=".72em" color="currentColor" dot={dot} /></span></span>))}
    </div>
  </div>
)
