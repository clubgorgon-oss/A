import { MEDIA } from '../content'
import { Reveal } from './Reveal'
import { ScrubFrame } from './ScrubFrame'

export type FilmKey = keyof typeof MEDIA

/** A film at its native 16:9, uncropped, with its caption below it (never over it). */
export function Reel({ k, note, eager = false, className }: { k: FilmKey; note?: string; eager?: boolean; className?: string }) {
  return (
    <Reveal className={className}>
      <figure>
        <ScrubFrame film={MEDIA[k]} eager={eager} frameClassName="rounded-[var(--radius-lg)]" />
        <figcaption className="label-track mt-3 flex items-baseline justify-between gap-4 text-muted">
          <span>{MEDIA[k].note}</span>
          {note && <span className="text-right">{note}</span>}
        </figcaption>
      </figure>
    </Reveal>
  )
}
