import type { Metadata } from 'next'
import Link from 'next/link'
import { Legal, type Section } from '@/components/legal'

export const metadata: Metadata = { title: 'Terms of Service', description: 'The agreement between you and Callora when you use the CALFIT app.' }

const SECTIONS: Section[] = [
  ['who-can-use-calfit', '1. Who can use CALFIT', <>
<p>You must be at least 18 years old to use CALFIT. You sign in with your own Google account, and you are responsible for what happens in your CALFIT account.</p>
</>],
  ['what-calfit-does', '2. What CALFIT does', <>
<p>CALFIT is a tool that helps gyms run their day-to-day work and helps members use their gym. Members can check in, see their fees and receive plans. Owners and trainers can manage members, fees, plans and announcements.</p>
<p><strong>We are not your gym.</strong> Your membership, the fees you pay, refunds, and the services you receive are between you and your gym. CALFIT records fees and payments that the gym enters. CALFIT does not take payments from you.</p>
</>],
  ['if-you-run-a-gym', '3. If you run a gym', <>
<ul>
  <li>The information you enter about your gym and your members must be accurate, and you must have the right to use it.</li>
  <li>Only add people who are, or want to be, members or staff of your gym.</li>
  <li>Use members' information, including phone numbers, only to run your gym, and follow the law when you message them.</li>
  <li>You are responsible for the people you make trainers or give access to your gym.</li>
</ul>
</>],
  ['fair-use', '4. Fair use', <>
<p>When you use CALFIT, you agree not to:</p>
<ul>
  <li>check in when you are not at the gym, or help someone else do so;</li>
  <li>use someone else's account, or pretend to be someone else;</li>
  <li>harass other people or post anything unlawful or offensive;</li>
  <li>try to break, overload, copy or reverse engineer the app or its servers;</li>
  <li>collect other users' data without permission.</li>
</ul>
</>],
  ['health-and-training', '5. Health and training', <>
<p>Workout and diet plans in CALFIT come from your gym's trainers, not from us. They are not medical advice. Talk to a doctor before starting a new exercise or diet programme, especially if you have a health condition. You exercise at your own risk.</p>
</>],
  ['your-content', '6. Your content', <>
<p>You own what you put into CALFIT. You allow us to store and show it as needed to run the app for you and your gym. We may remove content that breaks these terms.</p>
</>],
  ['suspending-or-closing-accounts', '7. Suspending or closing accounts', <>
<p>You can stop using CALFIT and ask us to delete your account at any time (see the <Link href="/privacy">Privacy Policy</Link>). We may suspend or close an account that breaks these terms or puts other users at risk.</p>
</>],
  ['availability', '8. Availability', <>
<p>We work to keep CALFIT running well, but we provide it "as is". It may sometimes be slow or unavailable, and features may change. We are not liable for indirect losses, or for losses caused by your gym or by events outside our reasonable control. Where the law allows, our total liability to you is limited to the amount you paid us for CALFIT in the last 12 months.</p>
</>],
  ['changes-to-these-terms', '9. Changes to these terms', <>
<p>We may update these terms. If we do, we change the date at the top, and for important changes we tell you in the app. If you keep using CALFIT after a change, you accept the new terms.</p>
</>],
  ['law', '10. Law', <>
<p>These terms are governed by the laws of India.</p>
</>],
  ['contact', '11. Contact', <>
<p>Callora, India<br />Email: <a href="mailto:contact@callora.co.in">contact@callora.co.in</a></p>
</>],
]

export default function Terms() {
  return <Legal bg="bg-page" title="Terms of Service" date="Last updated: 19 December 2026" sections={SECTIONS} intro={<>
<p>These terms are an agreement between you and Callora, India ("we", "us"), which operates the CALFIT app. By signing in to CALFIT, you agree to these terms and to our <Link href="/privacy">Privacy Policy</Link>. If you do not agree, please do not use CALFIT.</p>
</>} />
}
