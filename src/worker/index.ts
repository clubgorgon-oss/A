import { Hono } from 'hono'

import { validateBrief, validatePortfolio, type FieldErrors } from '../shared/validation.ts'

// The Worker in front of the static site. The form routes validate input and
// return a reference; connect them to email, a CRM or a D1 table to keep the
// enquiries. Everything else falls through to the built assets (SPA mode).
type Env = {
  ASSETS: Fetcher
  /** Email delivery through Resend (resend.com). All three must be set to send mail. */
  RESEND_API_KEY?: string
  /** Where portfolio requests are emailed to (the studio's inbox). */
  PORTFOLIO_TO_EMAIL?: string
  /** Sender on a domain verified in Resend, e.g. "KLN Works <portfolio@klnworks.com>". */
  PORTFOLIO_FROM_EMAIL?: string
  /** Optional fallback: a URL (Zapier, Make, Slack, Formspree...) that receives each request as JSON. */
  PORTFOLIO_WEBHOOK?: string
}

const app = new Hono<{ Bindings: Env }>()

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) => Response.json({ error: 'Please check the highlighted fields.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Send a JSON object.' }, { status: 400 })

app.get('/api/health', (c) => c.json({ ok: true }))

// "Send me the portfolio": an email address. If PORTFOLIO_WEBHOOK is set the
// request is forwarded there; otherwise it is only logged (Workers logs).
app.post('/api/portfolio-requests', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
  if (typeof body.website === 'string' && body.website.trim()) return c.json({ ok: true, reference: reference('PF') }, 201)
  const errors = validatePortfolio(body)
  if (Object.keys(errors).length) return invalid(errors)
  const email = String(body.email).trim()
  const ref = reference('PF')
  const { RESEND_API_KEY: key, PORTFOLIO_TO_EMAIL: to, PORTFOLIO_FROM_EMAIL: from, PORTFOLIO_WEBHOOK: hook } = c.env
  const at = new Date().toISOString()
  try {
    if (key && to && from) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject: `Portfolio request ${ref}`,
          text: `Someone asked for the KLN Works portfolio.\n\nEmail: ${email}\nReference: ${ref}\nReceived: ${at}\n\nReply to this message to answer them directly.`,
        }),
      })
      if (!res.ok) throw new Error(`resend ${res.status}`)
    } else if (hook) {
      const res = await fetch(hook, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ type: 'portfolio-request', reference: ref, email, at }),
      })
      if (!res.ok) throw new Error(`webhook ${res.status}`)
    } else {
      return Response.json({ error: 'Portfolio requests are not available yet. Please contact the studio by email.' }, { status: 503 })
    }
  } catch (err) {
    console.error('portfolio delivery failed', ref, err)
    return Response.json({ error: 'We could not record your request. Please try again in a moment.' }, { status: 502 })
  }
  return c.json({ ok: true, reference: ref }, 201)
})

// The enquiry brief.
app.post('/api/enquiries', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateBrief(body)
  if (Object.keys(errors).length) return invalid(errors)
  return Response.json({ error: 'Enquiries are not available yet. Please contact the studio by email.' }, { status: 503 })
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
