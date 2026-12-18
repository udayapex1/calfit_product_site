import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { PageShell } from '@/components/page-shell'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Privacy policy', description: 'What Calfit collects, why, who sees it and how to change or delete it.' }

const mail = <a href={`mailto:${site.privacyEmail}`} className="font-bold underline underline-offset-4">{site.privacyEmail}</a>
const DATA: [string, string, string][] = [
  ['Account', 'Name, email address', 'To create your account and sign you in'],
  ['Profile', 'Bio, goal, home gym, people you follow', 'To show your profile and connect you with your gym'],
  ['Training', 'Workouts, sets, weights, personal records, class bookings, estimated calories', 'To keep your history and work out streaks, volume and your Calfit Score'],
  ['Community', 'Posts, photos, comments, likes and messages', 'To deliver them to the people you share them with'],
  ['Check-ins', 'The gym you checked in to and the time. We do not track your location in the background', 'To show who is training and give the gym its busy hours'],
  ['Settings', 'Units, visibility and notification choices', 'To respect what you chose'],
]
const SECTIONS: [id: string, title: string, body: ReactNode][] = [
  ['scope', 'What this policy covers', <><p>This policy explains how {site.legalName} (“we”) handles personal information on this website, in the interactive demo and in the Calfit app. {site.legalName} is responsible for that information. Our address is {site.address}.</p></>],
  ['website', 'This website and the demo', <><p>This website sets no cookies, runs no analytics or advertising trackers and has no forms that send us information. Fonts are served from the site itself. Like any website, our hosting provider may keep short-lived technical logs, such as IP addresses, to keep the service secure.</p><p>The demo runs inside your browser with fictional people and gyms. Anything you type or upload in it is saved only in your browser’s local storage and is not sent to us. To remove it, choose “Reset demo data” in the demo’s Settings or clear this site’s data in your browser.</p></>],
  ['collect', 'What the app collects, and why', <><p>When you use a Calfit account, we collect only what the features need.</p>
    <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Table of collected data"><table className="w-full min-w-[560px] border-collapse text-left text-base"><thead><tr className="border-b-2 border-ink"><th scope="col" className="py-3 pr-4">Type</th><th scope="col" className="py-3 pr-4">What it includes</th><th scope="col" className="py-3">Why we use it</th></tr></thead><tbody>{DATA.map(([a, b, c]) => <tr key={a} className="border-b border-line align-top"><th scope="row" className="py-4 pr-4 font-extrabold">{a}</th><td className="py-4 pr-4">{b}</td><td className="py-4">{c}</td></tr>)}</tbody></table></div>
    <p>Training records can say something about your health. We use them to run the features you see, not for advertising, and where the law requires your consent we ask for it first.</p></>],
  ['see', 'Who can see it', <><ul><li><strong>Other members</strong> see your profile, posts and check-ins. If you switch off “Public profile”, members outside your gym cannot find you.</li><li><strong>Leaderboards</strong> show your name and score unless you switch off “Show me on leaderboards”.</li><li><strong>Your trainer</strong> sees your plan, how much of it you completed, your strength progress and your latest session.</li><li><strong>Your gym</strong> sees its members, their check-ins and overall engagement.</li><li><strong>Private messages</strong> are shown only to the people in the conversation. We may access one if it is reported to us or the law requires it.</li></ul></>],
  ['share', 'Who we share it with', <><p>We do not sell personal information. We share it only with companies that run parts of the service for us, such as hosting and email delivery, under contracts that limit what they may do with it; with authorities when the law requires it; and with a new owner if the business is sold, in which case we will tell you first.</p><p>Some of these companies may be in other countries. When information crosses borders, we use the safeguards the law requires.</p></>],
  ['keep', 'How long we keep it', <><p>We keep your information while your account is open. When you delete your account, we delete or anonymise it, except for records we must keep by law. Copies in backups are removed as those backups expire.</p></>],
  ['rights', 'Your choices and rights', <><p>In Settings you can edit your profile, hide from leaderboards, limit who finds you and turn off push notifications or the weekly email.</p><p>You can also ask us for a copy of your information, or ask us to correct it, delete it, or stop using it in a particular way. Where we rely on your consent, you can withdraw it at any time. Write to {mail}. If you are unhappy with our answer, you can complain to your local data protection authority.</p></>],
  ['safe', 'How we protect it', <><p>We encrypt information in transit and limit staff access to those who need it. No system is perfectly secure. If a breach puts you at risk, we will tell you and the authorities as the law requires.</p></>],
  ['children', 'Age limit', <><p>Calfit is for people aged {site.minAge} and over. If you believe someone younger has an account, tell us and we will remove it.</p></>],
  ['changes', 'Changes and contact', <><p>If we change this policy in a way that matters, we will tell you in the app or by email before it takes effect. The date at the top always shows the latest version.</p><p>Questions? Write to {mail}.</p></>],
]

export default function Privacy() {
  return (
    <PageShell bg="bg-mint">
      <section className="bg-mint pb-16 pt-14 lg:pb-20 lg:pt-20">
        <div className="wrap">
          <h1 className="display text-[clamp(3.25rem,9vw,8rem)]">Privacy policy</h1>
          <p className="mt-5 text-xl font-bold">Last updated {site.policyUpdated}</p>
          <div className="mt-10 max-w-3xl rounded-[36px] bg-white p-7 sm:p-9"><h2 className="text-2xl font-extrabold tracking-tight">The short version</h2><ul className="mt-4 list-disc space-y-2.5 pl-5 text-lg leading-relaxed marker:text-ink"><li>This website has no cookies and no trackers.</li><li>What you enter in the demo never leaves your browser.</li><li>The app collects what its features need. We do not sell it.</li><li>You can hide from leaderboards and from members outside your gym.</li></ul></div>
        </div>
      </section>
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[280px_1fr] lg:gap-20 lg:py-24">
        <nav aria-label="On this page" className="h-fit lg:sticky lg:top-28"><ol>{SECTIONS.map(([id, title]) => <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center font-bold text-mute underline-offset-4 hover:text-ink hover:underline">{title}</a></li>)}</ol></nav>
        <div className="min-w-0 max-w-[70ch] space-y-14">{SECTIONS.map(([id, title, body]) => <section key={id} id={id}><h2 className="text-3xl font-extrabold tracking-tight">{title}</h2><div className="mt-4 space-y-4 text-lg leading-relaxed [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-3 [&_ul]:pl-5">{body}</div></section>)}</div>
      </div>
    </PageShell>
  )
}
