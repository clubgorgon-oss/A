// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns a map of field -> message; empty = valid.
import { BRIEF } from '../content.ts'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s-]{7,20}$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const oneOf = (v: unknown, list: readonly string[]) => list.includes(str(v))

function person(input: Record<string, unknown>, errors: FieldErrors) {
  const name = str(input.name)
  const email = str(input.email)
  const phone = str(input.phone)
  if (name.length < 2) errors.name = 'Enter your full name.'
  else if (name.length > 120) errors.name = 'Keep your name under 120 characters.'
  if (!EMAIL.test(email)) errors.email = 'Enter a valid email address.'
  if (phone && !PHONE.test(phone)) errors.phone = 'Enter a valid phone number.'
}

export type BriefInput = {
  typology: string
  stage: string
  location: string
  budget: string
  timeline: string
  description: string
  name: string
  email: string
  phone: string
  company: string
  source: string
}

export function validateBriefStep(step: number, input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (step === 0) {
    if (!oneOf(input.typology, BRIEF.typologies)) errors.typology = 'Choose the kind of project.'
    if (!oneOf(input.stage, BRIEF.stages)) errors.stage = 'Choose where you are with the site.'
    const location = str(input.location)
    if (location.length < 2) errors.location = 'Enter a city or region.'
    else if (location.length > 120) errors.location = 'Keep the location under 120 characters.'
  }
  if (step === 1) {
    if (str(input.budget) && !oneOf(input.budget, BRIEF.budgets)) errors.budget = 'Choose one of the investment ranges.'
    if (!oneOf(input.timeline, BRIEF.timelines)) errors.timeline = 'Choose a timeline.'
    const description = str(input.description)
    if (description.length < 20) errors.description = 'Tell us a little more (at least 20 characters).'
    else if (description.length > 3000) errors.description = 'Keep the description under 3,000 characters.'
  }
  if (step === 2) {
    person(input, errors)
    if (str(input.company).length > 120) errors.company = 'Keep this under 120 characters.'
    if (str(input.source) && !oneOf(input.source, BRIEF.sources)) errors.source = 'Choose one of the options.'
  }
  return errors
}

export function validateBrief(input: Record<string, unknown>): FieldErrors {
  return { ...validateBriefStep(0, input), ...validateBriefStep(1, input), ...validateBriefStep(2, input) }
}

/** The "send me the portfolio" form: an email plus a hidden honeypot field. */
export function validatePortfolio(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const email = str(input.email)
  if (!EMAIL.test(email) || email.length > 254) errors.email = 'Enter a valid email address.'
  return errors
}
