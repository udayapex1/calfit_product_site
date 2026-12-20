'use client'

/** Runs while the HTML is parsed, before first paint. The type switch stops React warning about scripts it renders in the browser. */
export const InlineScript = ({ html }: { html: string }) => (
  <script type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
)
