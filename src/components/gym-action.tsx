import { ArrowRight } from 'lucide-react'
import { gymWhatsapp, site } from '@/lib/site'
import { DemoForm } from './demo-form'
import { LinkBtn } from './ui'

const chat = gymWhatsapp && `https://wa.me/${gymWhatsapp}?text=${encodeURIComponent('Hi, I run a gym and would like a demo of Calfit.')}`

/** The button for gym owners. It goes to the form in BookDemo, further down the same page. */
export const GymAction = () => <LinkBtn href="#demo">Book a demo<ArrowRight size={19} /></LinkBtn>

/** Last section of the pages for gym owners: the form, with a direct way to write beside it. */
export const BookDemo = ({ title, source }: { title: string; source: string }) => (
  <section id="demo" className="relative overflow-hidden bg-lav py-20 lg:py-28">
    <div className="wrap grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <div>
        <h2 className="display text-[clamp(2.75rem,6vw,5.5rem)]">{title}</h2>
        <p className="mt-6 max-w-[40ch] text-xl leading-relaxed">Tell us about your gym, and we’ll call you to set up a demo.</p>
        <p className="mt-4 text-lg">Rather write? <a href={chat || `mailto:${site.email}?subject=${encodeURIComponent('Calfit for my gym')}`} className="font-bold underline underline-offset-4">{chat ? 'Message us on WhatsApp' : 'Send us an email'}</a>.</p>
      </div>
      <DemoForm source={source} />
    </div>
  </section>
)
