// One place for the details that differ between now and launch.
export const site = {
  name: 'Calfit',
  url: 'https://example.com', // TODO before launch: your real domain
  legalName: 'Calfit', // TODO before launch: registered company name
  address: '[registered address]', // TODO before launch
  privacyEmail: 'privacy@example.com', // TODO before launch: a monitored inbox
  minAge: 16, // TODO before launch: confirm for the countries you serve
  policyUpdated: '19 December 2026',
}

/** Deep link into the interactive demo, e.g. demo('/workout'). */
export const demo = (path = '/app') => `/demo.html#${path}`

export const nav = [
  ['/features', 'Features'],
  ['/design', 'Design'],
  ['/privacy', 'Privacy'],
] as const
