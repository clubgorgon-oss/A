import { BracketLabel } from './BracketLink'
import { MaskLines } from './MaskLines'
import { Reel, type FilmKey } from './Reel'

const films: FilmKey[] = [
  'processGallery',
  'processPortrait',
  'processDirection',
  'processMaterials',
  'processArchitecture',
  'processDrawing',
  'processStone',
]

export function ProcessFilms() {
  return (
    <section aria-labelledby="process-films-title" className="border-t border-line bg-paper">
      <div className="container-page py-24 md:py-36">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <div>
            <BracketLabel as="p">A closer look</BracketLabel>
            <h2 id="process-films-title" className="mt-8 font-display text-[clamp(2.4rem,1rem+4.7vw,5.75rem)] leading-[0.88] tracking-[-0.055em]">
              <MaskLines onView lines={[{ text: 'Ideas in' }, { text: 'motion.', className: 'text-ash' }]} />
            </h2>
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-muted">A collection of films exploring identity, materials and space.</p>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
          {films.map((film, index) => (
            <Reel key={film} k={film} className={index === 0 ? 'md:col-span-2' : undefined} />
          ))}
        </div>
      </div>
    </section>
  )
}
