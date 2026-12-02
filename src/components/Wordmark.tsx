import { Link } from 'react-router'

import { SITE } from '../content'
import { cx } from '../lib/cx'

/** The KLN Works logo (Logo, Color Palets/KLN_wordmark_transparent.png), red KLN over ivory WORKS. Same artwork on every background. */
const HEIGHT = { md: 30, lg: 46, header: 48 } as const

export function Wordmark({ className, size = 'md', onClick }: { tone?: 'ink' | 'light'; className?: string; size?: 'md' | 'lg' | 'header'; onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} aria-label={`${SITE.name}, home`} className={cx('inline-flex min-h-11 items-center', className)}>
      <img src="/brand/kln-works.png" alt="" width={Math.round(HEIGHT[size] * 1.725)} height={HEIGHT[size]} style={{ height: HEIGHT[size], width: 'auto' }} className="block select-none" draggable={false} />
    </Link>
  )
}
