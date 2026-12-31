import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { AuraDemo, BestDemo, CameraDemo } from './app-demos'
import { LinkBtn } from './ui'

const Card = ({ title, className = '', children }: { title: string; className?: string; children: ReactNode }) => (
  <article className={`rounded-[44px] p-5 sm:p-8 ${className}`}><h3 className="mb-7 max-w-[12ch] text-[2.1rem] font-extrabold leading-none tracking-tight">{title}</h3>{children}</article>
)

/** Three working pieces of the app, hung at different heights. The full list is on the features page. */
export const Together = () => (
  <section id="together" className="bg-page py-20 lg:py-32">
    <div className="wrap grid items-start gap-5 lg:grid-cols-3">
      <div className="space-y-10 lg:col-span-2 lg:row-start-1 lg:pb-14">
        <h2 className="display max-w-[11ch] text-[clamp(3rem,8.4vw,7.75rem)]">Don’t read about it. Press it.</h2>
        <div className="flex flex-wrap items-center gap-6"><LinkBtn href="/features">Every feature, working<ArrowRight size={19} /></LinkBtn><p className="max-w-[34ch] text-lg leading-snug">These are the app’s own rules, running on this page.</p></div>
      </div>
      <Card title="Tap for a photo. Hold for a video." className="bg-lav lg:sticky lg:top-24 lg:col-start-3 lg:row-span-2 lg:row-start-1"><CameraDemo /></Card>
      <div className="grid items-start gap-5 lg:col-span-2 lg:row-start-2 lg:grid-cols-2">
        <Card title="Beat 110 kg." className="bg-white"><BestDemo /></Card>
        <Card title="See who’s just ahead." className="bg-white lg:mt-24"><AuraDemo /></Card>
      </div>
    </div>
  </section>
)
