import type { NextConfig } from 'next'

const config: NextConfig = {
  turbopack: { root: import.meta.dirname },
  // public/app is the Calfit app built for the web. Its own router handles every path under /app.
  rewrites: async () => [{ source: '/app', destination: '/app/index.html' }, { source: '/app/:path((?!_expo/|assets/).*)', destination: '/app/index.html' }],
}
export default config
