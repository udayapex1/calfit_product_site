// One place for the details that differ between now and launch.
export const site = {
  name: 'Calfit',
   url: "https://www.calfit.co.in", // TODO before launch: your real domain
  legalName: 'Callora',
  email: 'contact@callora.co.in',
}

/** WhatsApp number for gym enquiries: country code and digits only, e.g. '919876543210'. While empty, the link beside the demo form is an email link. */
export const gymWhatsapp: string = ''

/**
 * Where gym owners write to pay for their subscription.
 * TODO [FILL IN: contact email / WhatsApp number]. WhatsApp: country code and digits only.
 * While both are empty, the pay buttons use the general email above.
 */
export const payContact: { email: string; whatsapp: string } = { email: '', whatsapp: '' }

/** What a gym pays. Every price on the site comes from here. */
export const price = { trial: '2 months', month: '₹499', year: '₹4,999', maxGyms: 3 }

/** Paste a store link into `url` when the app is live there. While it is empty, the site shows "Coming soon". */
export const stores = [
  { id: 'google', platform: 'Android', name: 'Google Play', by: '', url: '' }, // https://play.google.com/store/apps/details?id=...
  { id: 'indus', platform: 'Android', name: 'Indus Appstore', by: 'by PhonePe', url: '' }, // https://www.indusappstore.com/...
  { id: 'apple', platform: 'iPhone', name: 'App Store', by: '', url: '' }, // https://apps.apple.com/app/...
] satisfies readonly { id: string; platform: string; name: string; by: string; url: string }[]

/** The page with the real app on sample data (public/app, built from calfit-code). */
export const demo = () => '/try'

export const nav = [
  ['/gyms', 'For gyms'],
  ['/features', 'Features'],
  ['/design', 'Design'],
  ['/privacy', 'Privacy'],
] as const
