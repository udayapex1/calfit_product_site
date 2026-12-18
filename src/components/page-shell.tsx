import type { ReactNode } from 'react'
import { Footer } from './footer'
import { Header } from './header'

export const PageShell = ({ bg, children }: { bg: string; children: ReactNode }) => (
  <><Header /><div className={`h-[72px] ${bg}`} /><main id="main">{children}</main><Footer /></>
)
