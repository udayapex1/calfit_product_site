import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import { Fx, FxGate } from '@/components/fx'
import { Motion } from '@/components/motion'
import { Splash } from '@/components/splash'
import { site } from '@/lib/site'
import './globals.css'

const urbanist = localFont({ src: '../fonts/urbanist.woff2', weight: '100 900', variable: '--font-urbanist', display: 'swap' })
const description = 'Calfit is a social fitness app for real gyms. Check in with a scan or a tap, keep a streak with your circle and climb the Aura boards.'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Calfit: fitness hits different together', template: '%s | Calfit' },
  description,
  openGraph: { siteName: site.name, type: 'website', description, images: [{ url: '/film/poster.jpg', width: 1920, height: 1080, alt: 'Calfit: fitness hits different together' }] },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { themeColor: '#f0ebf8' }

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={urbanist.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body><FxGate /><Splash /><Motion>{children}</Motion><Fx /></body>
    </html>
  )
}
