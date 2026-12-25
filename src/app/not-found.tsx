import { Headline } from '@/components/headline'
import { PageShell } from '@/components/page-shell'
import { LinkBtn } from '@/components/ui'
import { Weights } from '@/components/weights'

export default function NotFound() {
  return <PageShell bg="bg-page"><section className="relative min-h-[80svh] overflow-hidden bg-page py-28"><Weights /><div className="wrap pointer-events-none relative"><Headline text="Rest day for this page." className="text-[clamp(3.25rem,9vw,8rem)]" /><p className="enter mt-6 text-xl">We couldn’t find what you were looking for.</p><div className="enter pointer-events-auto mt-8 w-fit"><LinkBtn href="/">Back to the home page</LinkBtn></div></div></section></PageShell>
}
