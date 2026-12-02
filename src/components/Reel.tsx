import { MEDIA } from '../content'
import { Reveal } from './Reveal'
import { ScrubFrame } from './ScrubFrame'

export type FilmKey = keyof typeof MEDIA

const availableFilms: FilmKey[] = []

/** A film at its native 16:9, uncropped, with its caption below it (never over it). */
export function Reel({ k, note, eager = false, className }: { k: FilmKey; note?: string; eager?: boolean; className?: string }) {
  return (
    <Reveal className={className}>
      <figure>
        {availableFilms.includes(k) ? (
          <ScrubFrame film={MEDIA[k]} eager={eager} frameClassName="rounded-[var(--radius-lg)]" />
        ) : (
          <div className="flex aspect-video w-full flex-col justify-between rounded-[var(--radius-lg)] border border-line bg-mist p-5 sm:p-8" aria-label={`${MEDIA[k].label}: film coming soon`}>
            <span className="label-track text-ash">KLN Works / Moving image</span>
            <div>
              <span className="label-track text-signal">Film coming soon</span>
              <p className="mt-3 font-display text-[clamp(1.8rem,5vw,4rem)] leading-none text-ink">{MEDIA[k].label}</p>
            </div>
          </div>
        )}
        <figcaption className="label-track mt-3 flex items-baseline justify-between gap-4 text-muted">
          <span>{MEDIA[k].note}</span>
          {note && <span className="text-right">{note}</span>}
        </figcaption>
      </figure>
    </Reveal>
  )
}
