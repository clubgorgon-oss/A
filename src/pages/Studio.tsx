import { BracketLabel } from '../components/BracketLink'
import { ButtonArrow, ButtonLink } from '../components/Button'
import { PageHeader, SectionHeading } from '../components/PageHeader'
import { StatFigure } from '../components/StatFigure'
import { HOME, STUDIO } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Studio() {
  useDocumentTitle('Studio')
  return (
    <>
      <PageHeader eyebrow="Studio" title={STUDIO.title as [string, string]} intro={STUDIO.intro} />
      <section aria-label="The studio in numbers" className="container-page py-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {STUDIO.stats.map((s, i) => (
            <div key={s.label} className={i === 0 ? 'flex min-h-56 flex-col justify-between rounded-[var(--radius-lg)] bg-signal p-8 text-white' : 'flex min-h-56 flex-col justify-between rounded-[var(--radius-lg)] bg-mist p-8'}>
              <StatFigure value={s.value} size="lg" bar={false} />
              <p className="mt-6 font-display text-[1.25rem] tracking-[-0.03em]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="values" className="container-page py-16">
        <p className="max-w-3xl font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.4rem)] leading-[1.15] tracking-[-0.04em] text-muted text-pretty">{STUDIO.body}</p>
      </section>

      <section aria-labelledby="method" className="border-y border-line">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.8fr]">
          <SectionHeading id="method" eyebrow={STUDIO.methodLabel} title={STUDIO.methodTitle} />
          <ol className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2">
            {STUDIO.method.map((m, i) => (
              <li key={m.title} className="flex flex-col justify-between gap-10 bg-paper p-8">
                <span className="text-[13px] text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-[1.75rem]">{m.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{m.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="conviction" className="on-dark bg-night py-20 text-white">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <BracketLabel as="h2" tone="light">
              <span id="conviction">Our conviction</span>
            </BracketLabel>
            <p className="mt-10 font-display text-[clamp(2rem,1.3rem+2.4vw,3.6rem)] leading-[1.05] tracking-[-0.04em]">{STUDIO.convictionTitle}</p>
          </div>
          <div className="flex flex-col justify-between gap-10 text-[16px] leading-relaxed text-white/80">
            <p>{STUDIO.convictionBody}</p>
            <div className="border-t border-night-line pt-6">
              <p className="label-track text-night-muted">Where we work</p>
              <p className="mt-3 font-display text-[1.5rem] text-white">{STUDIO.where}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-xl font-display text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] leading-[1.1] tracking-[-0.04em]">
            A new development, a changing business or a more ambitious market position starts with a conversation.
          </p>
          <ButtonLink to="/contact" size="lg" iconRight={<ButtonArrow />}>
            {HOME.cta.button}
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
