import { PageShell } from '@/components/page-shell'
import { LinkBtn } from '@/components/ui'

export default function NotFound() {
  return <PageShell bg="bg-sky"><section className="bg-sky py-28"><div className="wrap"><h1 className="display text-[clamp(3.25rem,9vw,8rem)]">Rest day for this page.</h1><p className="mt-6 text-xl">We couldn’t find what you were looking for.</p><div className="mt-8"><LinkBtn href="/">Back to the home page</LinkBtn></div></div></section></PageShell>
}
