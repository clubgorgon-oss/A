import { Check } from 'lucide-react'
import { useState } from 'react'

import { Accordion } from '../components/Accordion'
import { BracketLabel } from '../components/BracketLink'
import { ButtonArrow, ButtonLink } from '../components/Button'
import { PageHeader, SectionHeading } from '../components/PageHeader'
import { FAQS, HOME, PROCESS, SERVICES } from '../content'
import { cx } from '../lib/cx'
import { pad2 } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Services() {
  useDocumentTitle('Expertise')
  const [stage, setStage] = useState(0)
  return (
    <>
      <PageHeader
        eyebrow="Expertise"
        title={['Strategic thinking.', 'Distinctive expression.']}
        intro="Three connected disciplines, scoped around the business and the work required. Some engagements begin with the strategic foundation; others require a broader identity and launch system."
        aside={
          <ButtonLink to="/contact" iconRight={<ButtonArrow />} className="self-start">
            {HOME.cta.button}
          </ButtonLink>
        }
      />
      <section aria-labelledby="disciplines" className="container-page py-16">
        <h2 id="disciplines" className="sr-only">
          Three disciplines
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <li key={s.title} className={cx('flex flex-col gap-8 rounded-[var(--radius-lg)] p-8', i === 0 ? 'on-dark bg-night text-white' : 'bg-mist')}>
              <div className="flex items-start justify-between">
                <h3 className="font-display text-[clamp(2rem,1.5rem+1.5vw,3rem)]">{s.title}</h3>
                <span className={cx('text-sm tabular-nums', i === 0 ? 'text-night-muted' : 'text-muted')}>{pad2(i + 1)}</span>
              </div>
              <div>
                <p className={cx('font-display text-[1.15rem] tracking-[-0.03em] normal-case', i === 0 ? 'text-signal' : 'text-ink')}>{s.lead}</p>
                <p className={cx('mt-2 max-w-md text-[16px]', i === 0 ? 'text-white/85' : 'text-muted')}>{s.body}</p>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-[15px]">
                    <Check className={cx('size-4 shrink-0', i === 0 ? 'text-signal' : 'text-ink')} aria-hidden /> {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="process" className="border-y border-line">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading id="process" eyebrow="Process" title="Four stages" />
            <p className="mt-6 max-w-sm text-[15px] text-muted">Choose a stage to see what happens in it and what it produces.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
            <ol role="tablist" aria-label="Stages" aria-orientation="vertical" className="flex gap-1 overflow-x-auto md:flex-col">
              {PROCESS.map((p, i) => (
                <li key={p.title} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    id={`stage-tab-${i}`}
                    aria-selected={stage === i}
                    aria-controls="stage-panel"
                    tabIndex={stage === i ? 0 : -1}
                    onClick={() => setStage(i)}
                    onKeyDown={(e) => {
                      const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
                      if (!d) return
                      e.preventDefault()
                      const n = (i + d + PROCESS.length) % PROCESS.length
                      setStage(n)
                      document.getElementById(`stage-tab-${n}`)?.focus()
                    }}
                    className={cx('flex h-12 w-full items-center gap-3 rounded-full px-4 text-left text-[15px] whitespace-nowrap transition-colors', stage === i ? 'bg-ink text-paper' : 'text-muted hover:bg-mist hover:text-ink')}
                  >
                    <span className={cx('text-[12px] tabular-nums', stage === i ? 'text-signal' : '')}>{pad2(i + 1)}</span>
                    {p.title}
                  </button>
                </li>
              ))}
            </ol>
            <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${stage}`} className="flex min-h-72 flex-col justify-between rounded-[var(--radius-lg)] bg-signal p-8 text-white">
              <div className="flex items-center justify-between">
                <BracketLabel tone="light">{`Stage ${pad2(stage + 1)}`}</BracketLabel>
              </div>
              <div>
                <h3 className="font-display text-[clamp(2.5rem,2rem+2vw,4rem)]">{PROCESS[stage].title}</h3>
                <p className="mt-3 max-w-lg text-[17px] leading-relaxed">{PROCESS[stage].body}</p>
                <p className="mt-5 text-sm font-medium">{PROCESS[stage].note}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq" className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading id="faq" eyebrow="Questions" title="Before a first conversation" />
        <Accordion items={FAQS.map((f, i) => ({ id: `faq-${i}`, title: f.q, body: f.a }))} defaultOpen="faq-0" />
      </section>
    </>
  )
}
