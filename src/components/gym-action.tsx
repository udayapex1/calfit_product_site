import { ArrowRight, MessageCircle } from 'lucide-react'
import { gymWhatsapp, site } from '@/lib/site'
import { LinkBtn } from './ui'

const chat = gymWhatsapp && `https://wa.me/${gymWhatsapp}?text=${encodeURIComponent('Hi, I run a gym and would like a demo of Calfit.')}`

/** The button for gym owners: WhatsApp when there is a number in site.ts, email until then. */
export const GymAction = () => chat
  ? <LinkBtn href={chat}><MessageCircle size={19} />Book a demo on WhatsApp</LinkBtn>
  : <LinkBtn href={`mailto:${site.email}?subject=${encodeURIComponent('Calfit for my gym')}`}>Ask us for a demo<ArrowRight size={19} /></LinkBtn>
