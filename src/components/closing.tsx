import { demo } from '@/lib/site'
import { Ring } from './ring'
import { LinkBtn } from './ui'

export const Closing = ({ more = true }: { more?: boolean }) => (
  <section className="overflow-hidden bg-pale">
    <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-28">
      <div>
        <h2 data-title="roll" className="display text-[clamp(3.25rem,8vw,7.5rem)]">The circle has a gap. It’s you.</h2>
        <p className="mt-6 max-w-[40ch] text-xl leading-relaxed">Try the real app in your browser, on made-up people and numbers. No account, and nothing you type leaves your browser.</p>
        <div className="mt-9 flex flex-wrap gap-3"><LinkBtn href={demo()}>Try the demo</LinkBtn>{more && <LinkBtn variant="light" href="/features">All features</LinkBtn>}</div>
      </div>
      <div className="flex justify-center"><Ring /></div>
    </div>
  </section>
)
