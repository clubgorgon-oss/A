import { Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { PORTFOLIO } from '../content'
import { postJson } from '../lib/api'
import { validatePortfolio } from '../shared/validation'
import { Button, ButtonArrow } from './Button'
import { Field, Input } from './Field'

/** One field, one button: visitors leave an email and we send them the portfolio. */
export function PortfolioForm() {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('') // honeypot, hidden from people
  const [error, setError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const [sentTo, setSentTo] = useState<string>()

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errors = validatePortfolio({ email })
    if (errors.email) return setError(errors.email)
    setError(undefined)
    setBusy(true)
    const res = await postJson('/api/portfolio-requests', { email: email.trim(), website })
    setBusy(false)
    if (res.ok) setSentTo(email.trim())
    else setError(res.fieldErrors?.email ?? res.error)
  }

  if (sentTo) {
    return (
      <div role="status" className="flex items-start gap-4">
        <span className="round inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-signal text-white">
          <Check className="size-5" aria-hidden />
        </span>
        <p className="text-[17px] leading-relaxed text-white">
          {PORTFOLIO.success} <strong className="font-semibold break-all">{sentTo}</strong>.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <Field label={PORTFOLIO.label} error={error} className="[&_label]:text-white">
        {(p) => <Input {...p} type="email" name="email" autoComplete="email" inputMode="email" required placeholder={PORTFOLIO.placeholder} value={email} onChange={(e) => setEmail(e.target.value)} />}
      </Field>
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>
      <Button type="submit" variant="signal" size="lg" loading={busy} iconRight={<ButtonArrow />} className="self-start">
        {PORTFOLIO.button}
      </Button>
      <p className="text-[13px] leading-snug text-night-muted">{PORTFOLIO.note}</p>
    </form>
  )
}
