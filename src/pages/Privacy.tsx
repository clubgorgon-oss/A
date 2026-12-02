import { BracketLabel } from '../components/BracketLink'
import { SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const SECTIONS = [
  {
    title: 'What this site collects',
    body: [
      'When you ask for the portfolio we receive the email address you type. When you send the enquiry form we receive what you type into it: your name, company, work email, the project type and timing you choose, your description of the brief and, if you give one, an estimated investment.',
      'The company that hosts the site keeps standard technical logs, such as IP address, browser type and the time of a visit, to keep the site running and secure.',
    ],
  },
  {
    title: 'How it is used',
    body: ['We use an enquiry to reply to you and to understand whether we are the right fit for the project. We do not sell personal information or use it for advertising.'],
  },
  {
    title: 'Where it goes',
    body: ['An enquiry is sent to our inbox by email, through the service that delivers the email for us. The website itself does not keep a copy.'],
  },
  {
    title: 'Cookies and tracking',
    body: ['This site sets no cookies and uses no analytics or advertising trackers.'],
  },
  {
    title: 'Your choices',
    body: [`Write to us to see, correct or delete what we hold about you: ${SITE.email}.`],
  },
]

export function Privacy() {
  useDocumentTitle('Privacy')
  return (
    <section className="container-page py-16 md:py-24">
      <BracketLabel>Privacy</BracketLabel>
      <h1 className="mt-8 font-display text-[clamp(2.75rem,1.4rem+5vw,6rem)] leading-[0.92]">
        <span className="block">Privacy</span>
        <span className="block text-ash">and your data</span>
      </h1>
      <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-muted">Last updated 22 November 2026. Draft for review: this text describes how the site works today and has not yet had legal review.</p>
      <div className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-2">
        {SECTIONS.map((s) => (
          <div key={s.title}>
            <h2 className="font-display text-[1.5rem]">{s.title}</h2>
            {s.body.map((p) => (
              <p key={p.slice(0, 24)} className="mt-3 text-[16px] leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
