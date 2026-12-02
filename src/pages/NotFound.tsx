import { BracketLabel, BracketLink } from '../components/BracketLink'
import { ButtonArrow, ButtonLink } from '../components/Button'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="container-page py-20 md:py-32">
      <BracketLabel>Error 404</BracketLabel>
      <h1 className="mt-8 font-display text-[clamp(3rem,1.4rem+6vw,7rem)] leading-[0.88]">
        <span className="block">Nothing on</span>
        <span className="block text-ash">this page</span>
      </h1>
      <p className="mt-8 max-w-md text-[17px] leading-relaxed text-muted">The page you were looking for has moved or was never made. Start from the beginning, or ask for the portfolio.</p>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <ButtonLink to="/" iconRight={<ButtonArrow />}>
          Back to home
        </ButtonLink>
        <BracketLink to="/#portfolio">Get the portfolio</BracketLink>
      </div>
    </section>
  )
}
