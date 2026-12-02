import { ArrowLeft, Check } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'

import { Button, ButtonArrow, ButtonLink } from '../components/Button'
import { ChoiceGroup, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { Stepper } from '../components/Stepper'
import { useToast } from '../components/Toast'
import { BRIEF } from '../content'
import { postJson } from '../lib/api'
import { validateBriefStep, type BriefInput, type FieldErrors } from '../shared/validation'

const EMPTY: BriefInput = { typology: '', stage: '', location: '', budget: '', timeline: '', description: '', name: '', email: '', phone: '', company: '', source: '' }

type Draft = { values: BriefInput; step: number }

/** The four-step project brief (draft kept in the browser until sent). */
export function BriefForm() {
  const toast = useToast()
  const [{ values: v, step }, setDraft] = useState<Draft>({ values: EMPTY, step: 0 })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState<string>()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const dirty = JSON.stringify(v) !== JSON.stringify(EMPTY)

  const set = <K extends keyof BriefInput>(k: K, value: BriefInput[K]) => {
    setDraft((d) => ({ ...d, values: { ...d.values, [k]: value } }))
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest)
  }
  const goTo = (n: number) => {
    setDraft((d) => ({ ...d, step: n }))
    setErrors({})
    setFormError(undefined)
    requestAnimationFrame(() => headingRef.current?.focus())
  }
  const next = (e: FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      const found = validateBriefStep(step, v)
      setErrors(found)
      if (Object.keys(found).length) {
        setFormError('Please check the highlighted fields.')
        return
      }
      goTo(step + 1)
      return
    }
    void submit()
  }
  const submit = async () => {
    setLoading(true)
    setFormError(undefined)
    const res = await postJson<{ reference: string }>('/api/enquiries', v)
    setLoading(false)
    if (res.ok) {
      setReference(res.data.reference)
      return
    }
    setFormError(res.error)
    if (res.fieldErrors) {
      setErrors(res.fieldErrors)
      const first = [0, 1, 2].find((s) => Object.keys(validateBriefStep(s, v)).length)
      if (first !== undefined) setDraft((d) => ({ ...d, step: first }))
    }
  }
  const reset = () => {
    setDraft({ values: EMPTY, step: 0 })
    setErrors({})
    setFormError(undefined)
    setReference(undefined)
  }

  return (
  <div>
    {reference ? (
      <div role="status" className="flex flex-col items-start gap-6 rounded-[var(--radius-lg)] bg-signal p-8 text-white md:p-12">
        <span className="round inline-flex size-14 items-center justify-center rounded-full bg-white text-signal">
          <Check className="size-6" aria-hidden />
        </span>
        <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3.5rem)]">Enquiry received</h2>
        <p className="max-w-lg text-[17px] leading-relaxed">
          Thank you, {v.name.split(' ')[0]}. Your reference is <strong className="font-semibold">{reference}</strong>. We will review the brief and suggest an appropriate next conversation at {v.email}.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/" iconRight={<ButtonArrow />}>
            Back to home
          </ButtonLink>
          <Button variant="outline" onClick={reset}>
            Start another brief
          </Button>
        </div>
      </div>
    ) : (
      <form onSubmit={next} noValidate className="flex flex-col gap-8">
        <Stepper steps={BRIEF.steps} current={step} onSelect={goTo} />
        <h2 ref={headingRef} tabIndex={-1} className="font-display text-[clamp(2rem,1.5rem+1.5vw,3rem)] focus:outline-none">
          {['The project', 'The scope', 'About you', 'Check and send'][step]}
        </h2>
        {formError && <FormMessage tone="error">{formError}</FormMessage>}

        {step === 0 && (
          <>
            <ChoiceGroup name="typology" label="What are you planning?" options={BRIEF.typologies} value={v.typology} onChange={(x) => set('typology', x)} error={errors.typology} />
            <ChoiceGroup name="stage" label="Where are you in the process?" options={BRIEF.stages} value={v.stage} onChange={(x) => set('stage', x)} error={errors.stage} />
            <Field label="Market or location" hint="City or country is enough" error={errors.location}>
              {(a) => <Input {...a} value={v.location} onChange={(e) => set('location', e.target.value)} placeholder="Cairo, Egypt" autoComplete="address-level2" />}
            </Field>
          </>
        )}

        {step === 1 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Estimated investment" optional error={errors.budget}>
                {(a) => (
                  <Select {...a} value={v.budget} onChange={(e) => set('budget', e.target.value)}>
                    <option value="">Choose a range</option>
                    {BRIEF.budgets.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="When would you like to start?" error={errors.timeline}>
                {(a) => (
                  <Select {...a} value={v.timeline} onChange={(e) => set('timeline', e.target.value)}>
                    <option value="">Choose a timeline</option>
                    {BRIEF.timelines.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </Select>
                )}
              </Field>
            </div>
            <Field label="Tell us about the brief" error={errors.description} hint={`${v.description.trim().length} / 3,000 characters`}>
              {(a) => <Textarea {...a} value={v.description} onChange={(e) => set('description', e.target.value)} rows={6} placeholder="The business, the project and what you are preparing for." />}
            </Field>
          </>
        )}

        {step === 2 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}>
                {(a) => <Input {...a} value={v.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />}
              </Field>
              <Field label="Email" error={errors.email}>
                {(a) => <Input {...a} type="email" value={v.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />}
              </Field>
              <Field label="Phone" optional error={errors.phone}>
                {(a) => <Input {...a} type="tel" value={v.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" />}
              </Field>
              <Field label="Company" optional error={errors.company}>
                {(a) => <Input {...a} value={v.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" />}
              </Field>
            </div>
            <Field label="How did you hear about us?" optional error={errors.source}>
              {(a) => (
                <Select {...a} value={v.source} onChange={(e) => set('source', e.target.value)}>
                  <option value="">Choose one</option>
                  {BRIEF.sources.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </Select>
              )}
            </Field>
          </>
        )}

        {step === 3 && (
          <dl className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2">
            {(
              [
                ['Project type', v.typology],
                ['Where you are', v.stage],
                ['Market', v.location],
                ['Investment', v.budget],
                ['Timeline', v.timeline],
                ['Company', v.company || '—'],
                ['Name', v.name],
                ['Email', v.email],
              ] as const
            ).map(([k, val]) => (
              <div key={k} className="bg-paper p-4">
                <dt className="text-[13px] text-muted">{k}</dt>
                <dd className="mt-1 font-medium break-words">{val}</dd>
              </div>
            ))}
            <div className="bg-paper p-4 sm:col-span-2">
              <dt className="text-[13px] text-muted">About the project</dt>
              <dd className="mt-1 whitespace-pre-line">{v.description}</dd>
            </div>
          </dl>
        )}

        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
          {step > 0 && (
            <Button variant="ghost" icon={<ArrowLeft className="size-4" aria-hidden />} onClick={() => goTo(step - 1)}>
              Back
            </Button>
          )}
          <Button type="submit" size="lg" loading={loading} iconRight={<ButtonArrow />} className="ml-auto">
            {step < 3 ? 'Continue' : 'Send brief'}
          </Button>
        </div>
        {dirty && (
          <p className="text-[13px] text-muted">
            Your draft will be lost if you leave this page.{' '}
            <button
              type="button"
              className="inline-flex min-h-10 items-center font-medium text-ink underline underline-offset-2"
              onClick={() => {
                reset()
                toast('Draft cleared')
              }}
            >
              Clear draft
            </button>
          </p>
        )}
      </form>
    )}
    </div>
  )
}
