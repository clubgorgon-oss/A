import { useParams } from 'react-router'

import { BracketLabel, BracketLink } from '../components/BracketLink'
import { PageHeader } from '../components/PageHeader'
import { Reel } from '../components/Reel'
import { Reveal } from '../components/Reveal'
import { WORK } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

/** One series of the work: the home page shows its lead film, this page holds the other two. */
export function Series() {
  const { slug } = useParams()
  const i = WORK.series.findIndex((s) => s.slug === slug)
  const s = WORK.series[i]
  useDocumentTitle(s ? `${s.name} · Work` : 'Work')
  if (!s) return <NotFound />
  const next = WORK.series[(i + 1) % WORK.series.length]
  return (
    <>
      <PageHeader
        eyebrow={`Series ${s.no} / ${s.name}`}
        title={s.title as unknown as [string, string]}
        intro={s.body}
        aside={<BracketLink to="/#work">All work</BracketLink>}
      />
      <section aria-label={`${s.name}: more films`} className="container-page py-16 md:py-24">
        <div className="flex items-baseline justify-between gap-4">
          <BracketLabel as="h2">The rest of {s.name}</BracketLabel>
          <span className="label-track text-ash">{s.more.length} films</span>
        </div>
        <div className="mt-10 grid gap-y-14">
          {s.more.map((k, n) => (
            <Reel key={k} k={k} eager={n === 0} />
          ))}
        </div>
      </section>
      <section aria-label="Next series" className="border-t border-line">
        <div className="container-page py-16 md:py-24">
          <Reveal>
            <BracketLink to={`/work/${next.slug}`} className="!gap-4">
              Next series
            </BracketLink>
            <p className="mt-6 font-display text-[clamp(3rem,1.5rem+7vw,9rem)] leading-[0.86]">
              <span className="label-track mr-4 align-top text-ash">{next.no}</span>
              {next.name}
            </p>
            <p className="mt-4 max-w-md text-[16px] text-muted">{next.line}</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
