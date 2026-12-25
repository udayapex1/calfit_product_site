import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { AuraDemo, CameraDemo, CheckInDemo } from './app-demos'
import { LinkBtn } from './ui'

const Card = ({ title, className = '', children }: { title: string; className?: string; children: ReactNode }) => (
  <article className={`flex flex-col gap-7 rounded-[40px] bg-app p-5 sm:p-8 ${className}`}><h3 className="text-[1.75rem] font-extrabold leading-[1.08] tracking-tight">{title}</h3><div className="mt-auto">{children}</div></article>
)

/** Home page summary of the app. The full list is on the features page. */
export const Together = () => (
  <section id="together" className="bg-page py-20 lg:py-32">
    <div className="wrap">
      <div className="mb-12 grid items-end gap-6 lg:grid-cols-[1.5fr_1fr]">
        <h2 data-title="weigh" className="display text-[clamp(2.75rem,7vw,6.25rem)]">Train together. See yourself get stronger.</h2>
        <p className="max-w-[44ch] text-xl leading-relaxed">Check in with a scan or a tap, climb the Aura boards and share the moment. Try them right here.</p>
      </div>
      <div data-land className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card title="Hold the button, or tap the gym tag."><CheckInDemo /></Card>
        <Card title="See exactly who’s ahead of you."><AuraDemo /></Card>
        <Card title="Tap for a photo. Hold for a video."><CameraDemo /></Card>
      </div>
      <div className="mt-10"><LinkBtn href="/features">See every feature<ArrowRight size={19} /></LinkBtn></div>
    </div>
  </section>
)
