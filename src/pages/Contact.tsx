import { BracketLabel } from '../components/BracketLink'
import { PageHeader } from '../components/PageHeader'
import { SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Contact() {
  useDocumentTitle('Discuss a project')
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={['Tell us what', 'you’re building']}
        intro="Tell us a little about the business, the project and what you’re preparing for. Send us an email and we’ll suggest an appropriate next conversation."
      />
      <section className="container-page grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <div className="border-t border-line pt-8">
          <BracketLabel as="p">Start a conversation</BracketLabel>
          <h2 className="mt-8 font-display text-[clamp(2.4rem,1.2rem+4vw,5rem)] leading-[0.95]">A good place to start.</h2>
          <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-muted">Share a little about your business, your project and what you are preparing for. We would love to hear what you have in mind.</p>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Project enquiry')}`} className="mt-8 inline-flex min-h-12 items-center rounded-full bg-ink px-7 text-sm font-semibold text-paper transition-opacity hover:opacity-80">Email your enquiry <span aria-hidden="true" className="ml-4">↗</span></a>
        </div>
        <aside className="flex flex-col gap-10">
          <div className="on-dark rounded-[var(--radius-lg)] bg-night p-8 text-white">
            <BracketLabel tone="light">Or write to us</BracketLabel>
            <a href={`mailto:${SITE.email}`} className="link-underline mt-6 inline-flex min-h-10 items-center font-display text-[clamp(1.4rem,1.1rem+0.8vw,1.9rem)] normal-case">
              {SITE.email}
            </a>
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="link-underline mt-1 block text-night-muted hover:text-white">
              <span className="inline-flex min-h-10 items-center">{SITE.phone}</span>
            </a>
          </div>
          {SITE.offices.map((o) => (
            <div key={o.city} className="border-t border-line pt-6">
              <h2 className="label-track">{o.city}</h2>
              <address className="mt-4 text-[15px] leading-relaxed not-italic">
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <span className="mt-1 block text-muted">{o.hours}</span>
              </address>
            </div>
          ))}
        </aside>
      </section>
    </>
  )
}
