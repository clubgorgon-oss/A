import { motion } from 'motion/react'
import { Link } from 'react-router'

import { BracketLabel, BracketLink } from '../components/BracketLink'
import { ButtonArrow, ButtonLink } from '../components/Button'
import { GlassCard } from '../components/GlassCard'
import { MaskLines } from '../components/MaskLines'
import { ProcessFilms } from '../components/ProcessFilms'
import { Reel } from '../components/Reel'
import { Reveal } from '../components/Reveal'
import { ScrollWords } from '../components/ScrollWords'
import { HOME, PORTFOLIO, SERVICES, SITE, WORK } from '../content'
import { pad2 } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <Work />
      <ProcessFilms />
      <Portfolio />
      <Closing />
      <CallToAction />
    </>
  )
}

function SectionIntro({ id, eyebrow, title, body }: { id: string; eyebrow: string; title: [string, string]; body: string }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end">
      <div>
        <BracketLabel as="p">{eyebrow}</BracketLabel>
        <h2 id={id} className="mt-8 font-display text-[clamp(2.4rem,1rem+4.7vw,5.75rem)] leading-[0.88] tracking-[-0.055em]">
          <MaskLines onView lines={[{ text: title[0] }, { text: title[1], className: 'text-ash' }]} />
        </h2>
      </div>
      <Reveal>
        <p className="max-w-md text-[16px] leading-relaxed text-muted">{body}</p>
      </Reveal>
    </div>
  )
}

// ---------------------------------------------------------------------------
// 1. Hero: the headline, stacked and huge on black, then the KLN figure (Origin) in full.

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-paper">
      <div className="container-page pt-[calc(80px+3rem)] lg:pt-[calc(80px+4.5rem)]">
        <div className="label-track flex items-center justify-between gap-6 text-muted">
          <span>[ {SITE.offices[0].city} ]</span>
          <span className="hidden sm:inline">{SITE.role}</span>
        </div>
        <h1 id="hero-title" className="mt-10 font-display text-[clamp(2.2rem,11.6vw,5rem)] leading-[0.9] lg:mt-14 lg:text-[clamp(3.4rem,0.6rem+9.4vw,11.5rem)] lg:leading-[0.86]">
          <MaskLines delay={0.15} lines={[{ text: HOME.title[0] }, { text: HOME.title[1], className: 'text-signal' }]} />
        </h1>
        <div className="mt-10 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
          <Reveal delay={0.5}>
            <p className="max-w-md text-[16px] leading-relaxed text-muted">
              Strategy, identity and commercial creative for real-estate developers and ambitious businesses. Across the GCC and selected European markets.
            </p>
          </Reveal>
          <Reveal delay={0.6} className="flex flex-wrap items-center gap-5">
            <ButtonLink to="/#portfolio" size="lg" iconRight={<ButtonArrow />}>
              <span className="label-track">{HOME.portfolio}</span>
            </ButtonLink>
            <BracketLink to="/expertise">{HOME.explore}</BracketLink>
          </Reveal>
        </div>
      </div>
      <div className="container-page mt-14 pb-16 lg:mt-20">
        <Reel k="klnFront" eager />
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// 2. The idea, in words that light up as you read.

function Intro() {
  const a = HOME.approach
  return (
    <section aria-label="Our idea" className="border-t border-line">
      <div className="container-page py-24 md:py-36">
        <BracketLabel as="p">{a.label}</BracketLabel>
        <ScrollWords className="mt-10 max-w-[24ch] font-display text-[clamp(1.9rem,1rem+3.4vw,4.6rem)] leading-[1.04] tracking-[-0.045em] normal-case sm:max-w-[28ch]">
          {`${a.lead} ${a.rest}`}
        </ScrollWords>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// 4. Three disciplines, as large rows.

function Services() {
  return (
    <section aria-labelledby="services-title" className="container-page py-24 md:py-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <BracketLabel as="h2">
          <span id="services-title">What we do</span>
        </BracketLabel>
        <BracketLink to="/expertise">{HOME.explore}</BracketLink>
      </div>
      <ul className="mt-12 border-t border-line">
        {SERVICES.map((s, i) => (
          <li key={s.title} className="border-b border-line">
            <Link to="/expertise" className="group grid gap-4 py-8 md:grid-cols-[4rem_1.5fr_1fr] md:items-baseline md:gap-8 md:py-12">
              <span className="label-track text-muted tabular-nums">{pad2(i + 1)}</span>
              <h3 className="font-display text-[clamp(2.2rem,0.9rem+5.2vw,6rem)] leading-[0.92] transition-[transform,color] duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:translate-x-3 group-hover:text-signal">
                {s.title}
              </h3>
              <div>
                <p className="font-display text-[1.25rem] tracking-[-0.03em] normal-case">{s.lead}</p>
                <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-muted">{s.items.slice(0, 3).join(' · ')}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

// ---------------------------------------------------------------------------
// 5. The work: three series, ONE film each. The other two films of a series live on /work/:slug.

function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 border-t border-line bg-paper">
      <div className="container-page pt-24 pb-6 md:pt-36">
        <SectionIntro id="work-title" eyebrow={WORK.eyebrow} title={WORK.title as unknown as [string, string]} body={WORK.body} />
      </div>
      {WORK.series.map((s, i) => (
        <SeriesRow key={s.slug} s={s} flip={i % 2 === 1} />
      ))}
    </section>
  )
}

function SeriesRow({ s, flip }: { s: (typeof WORK.series)[number]; flip: boolean }) {
  const href = `/work/${s.slug}`
  return (
    <div id={s.slug} className="container-page scroll-mt-20 py-14 md:py-20">
      <div className="grid gap-8 border-t border-line pt-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-20">
        <Link to={href} aria-label={`Explore the ${s.name} series`} className={flip ? 'lg:order-2 lg:col-span-7' : 'lg:col-span-7'}>
          <Reel k={s.lead} />
        </Link>
        <div className={flip ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5'}>
          <BracketLabel as="p">Series {s.no}</BracketLabel>
          <h3 className="mt-6 font-display text-[clamp(2.8rem,0.8rem+4.6vw,6rem)] leading-[0.86] tracking-[-0.055em]">
            <MaskLines onView lines={[{ text: s.name }]} />
          </h3>
          <Reveal>
            <p className="mt-5 font-display text-[1.25rem] tracking-[-0.03em] normal-case">{s.line}</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">{s.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <ButtonLink to={href} iconRight={<ButtonArrow />}>
                <span className="label-track">See the series</span>
              </ButtonLink>
              <span className="label-track text-ash">{pad2(s.more.length + 1)} films</span>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// 6. Portfolio on request: leave an email, receive the portfolio.

function Portfolio() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="on-dark scroll-mt-20 bg-signal text-white">
      <div className="container-page grid gap-12 py-24 md:py-32 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <BracketLabel as="p" tone="light">
            {PORTFOLIO.eyebrow}
          </BracketLabel>
          <h2 id="portfolio-title" className="mt-8 font-display text-[clamp(2.8rem,1rem+7vw,8.5rem)] leading-[0.86] tracking-[-0.055em]">
            <MaskLines onView lines={[{ text: PORTFOLIO.title[0] }, { text: PORTFOLIO.title[1], className: 'text-white/65' }]} />
          </h2>
          <p className="mt-8 max-w-md text-[17px] leading-relaxed font-medium text-black">{PORTFOLIO.body}</p>
        </div>
        <GlassCard data-cursor-skin="none" className="w-full max-w-md p-6">
          <p className="text-[17px] leading-relaxed text-white">Request a copy of our portfolio by email.</p>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Portfolio request')}`} className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 text-sm font-semibold text-black transition-opacity hover:opacity-80">
            Email us <ButtonArrow />
          </a>
        </GlassCard>
      </div>
    </section>
  )
}

/** The hooded figure closes the page as it opened it. */
function Closing() {
  return (
    <section aria-label="KLN, in profile" className="on-dark bg-night">
      <div className="container-page pt-24 pb-4 md:pt-32">
        <Reel k="klnProfile" />
      </div>
    </section>
  )
}

function CallToAction() {
  const c = HOME.cta
  return (
    <section aria-labelledby="cta-title" className="on-dark bg-night text-white">
      <div className="container-page grid gap-10 py-24 md:py-32 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h2 id="cta-title" className="font-display text-[clamp(3rem,1.2rem+6vw,7.5rem)] leading-[0.86]">
          <MaskLines onView lines={[{ text: c.title[0] }, { text: c.title[1], className: 'text-signal' }]} />
        </h2>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} className="flex flex-col items-start gap-6">
          <p className="max-w-md text-[17px] leading-relaxed text-white/80">{c.body}</p>
          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink to="/contact" size="lg" variant="signal" iconRight={<ButtonArrow />}>
              {c.button}
            </ButtonLink>
            <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center text-[15px] font-medium">
              {SITE.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
