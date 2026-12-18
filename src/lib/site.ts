// One place for the details that differ between now and launch.
export const site = {
  name: 'Calfit',
  url: 'https://example.com', // TODO before launch: your real domain
  legalName: 'Callora',
  email: 'contact@callora.co.in',
}

/** Deep link into the interactive demo, e.g. demo('/workout'). */
export const demo = (path = '/app') => `/demo.html#${path}`

export const nav = [
  ['/features', 'Features'],
  ['/design', 'Design'],
  ['/privacy', 'Privacy'],
] as const
