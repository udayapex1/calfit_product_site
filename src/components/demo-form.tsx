'use client'
import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from 'react'
import { btn } from './ui'

const URL = 'https://api.calfit.co.in/api/v1/demo-requests'
const FAILED = 'Something went wrong. Please try again.'
const OPTIONAL = ['email', 'city', 'members', 'message']
const SHOWN = ['name', 'gymName', 'phone', ...OPTIONAL]
const SIZES = ['Under 50', '50-100', '100-200', '200+']
const BOX = 'w-full rounded-3xl border-2 border-ink/50 bg-app px-5 text-lg font-medium transition-colors hover:border-ink aria-invalid:border-[#b3203a]'

type Errors = Record<string, string>

/** Sends straight to the Calfit API from the browser. `source` says which page the form is on. */
export function DemoForm({ source }: { source: string }) {
  const form = useRef<HTMLFormElement>(null)
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const [problem, setProblem] = useState('')
  const result = useRef<HTMLDivElement>(null)

  // keeps the answer clear of the bar at the bottom of the screen
  useEffect(() => { if (state === 'sent' || problem) result.current?.scrollIntoView({ block: 'nearest' }) }, [state, problem])

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'sending') return
    const el = e.currentTarget
    const body: Record<string, string> = { source }
    new FormData(el).forEach((v, k) => {
      // the bot trap goes exactly as it is; other optional fields are left out when empty
      const text = k === 'website' ? String(v) : String(v).trim()
      if (text || !OPTIONAL.includes(k)) body[k] = text
    })
    setState('sending'); setErrors({}); setProblem('')
    try {
      const res = await fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(30_000) })
      if (res.status === 201) { el.reset(); setState('sent'); return }
      const data = await res.json().catch(() => null)
      setState('idle')
      if (res.status === 429) return setProblem('Too many requests. Please try again later.')
      const found: Errors = {}
      if (res.status === 400 && data?.code === 'VALIDATION_FAILED' && Array.isArray(data.details)) {
        for (const d of data.details) if (SHOWN.includes(d?.field)) found[d.field] ??= String(d.message)
      }
      const first = SHOWN.find((f) => found[f])
      if (!first) return setProblem(FAILED)
      setErrors(found)
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    } catch {
      setState('idle'); setProblem(FAILED)
    }
  }

  const clear = (e: FormEvent<HTMLFormElement>) => {
    const { name } = e.target as HTMLInputElement
    if (errors[name]) setErrors(({ [name]: _, ...rest }) => rest)
    if (state === 'sent') setState('idle')
  }
  const bind = (name: string) => ({ id: `demo-${name}`, name, 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `demo-${name}-error` : undefined })
  const field = (name: string, label: string, control: ReactNode, wide = false) => (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={`demo-${name}`} className="mb-2 block font-bold">{label}{OPTIONAL.includes(name) && <span className="font-medium text-mute"> (optional)</span>}</label>
      {control}
      {errors[name] && <p id={`demo-${name}-error`} className="mt-2 font-bold text-[#b3203a]">{errors[name]}</p>}
    </div>
  )
  const input = (name: string, label: string, props: InputHTMLAttributes<HTMLInputElement>) => field(name, label, <input {...bind(name)} {...props} className={`${BOX} h-14`} />)

  return (
    <form ref={form} onSubmit={send} onInput={clear} aria-label="Book a demo" className="rounded-[40px] bg-white p-6 text-left text-ink sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        {input('name', 'Your name', { required: true, minLength: 2, maxLength: 80, autoComplete: 'name' })}
        {input('gymName', 'Gym name', { required: true, minLength: 2, maxLength: 100, autoComplete: 'organization' })}
        {input('phone', 'Mobile number', { required: true, type: 'tel', autoComplete: 'tel', placeholder: '98765 43210' })}
        {input('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {input('city', 'City', { maxLength: 80, autoComplete: 'address-level2' })}
        {field('members', 'Members', <select {...bind('members')} defaultValue="" className={`${BOX} h-14`}><option value="">Choose</option>{SIZES.map((s) => <option key={s}>{s}</option>)}</select>)}
        {field('message', 'Message', <textarea {...bind('message')} rows={3} maxLength={1000} className={`${BOX} block py-4`} />, true)}
      </div>
      {/* Bot trap: people never see or reach it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden"><label>Website<input type="text" name="website" autoComplete="off" tabIndex={-1} /></label></div>
      <button type="submit" disabled={state === 'sending'} className={`${btn()} mt-6 w-full disabled:opacity-60`}>{state === 'sending' ? 'Sending…' : 'Book a demo'}</button>
      <div ref={result} className="scroll-mb-36">
      <p role="status" className={state === 'sent' ? 'mt-4 rounded-3xl bg-pale px-5 py-4 text-lg font-bold' : ''}>{state === 'sent' && 'Thanks! We’ll call you within a day.'}</p>
      <p role="alert" className={problem ? 'mt-4 text-lg font-bold text-[#b3203a]' : ''}>{problem}</p>
      </div>
      <p className="mt-4 text-mute">We use these details only to contact you about a demo. <Link href="/privacy" className="font-bold text-ink underline underline-offset-4">Privacy policy</Link></p>
    </form>
  )
}
