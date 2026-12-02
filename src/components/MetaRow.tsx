import type { ReactNode } from 'react'

import { pad2 } from '../lib/format'
import { cx } from '../lib/cx'

/** A row of numbered cells divided by hairlines: 01 CASA NOMA | 02 TOKYO, JP | … */
export function MetaRow({ items, tone = 'light', className, as: Tag = 'dl' }: { items: { label: string; value: ReactNode }[]; tone?: 'light' | 'ink'; className?: string; as?: 'dl' }) {
  return (
    <Tag className={cx('grid grid-cols-2 md:grid-cols-4', className)}>
      {items.map((it, i) => (
        <div
          key={`${it.label}-${i}`}
          className={cx(
            'flex flex-col gap-1.5 border-l py-1 pl-4 first:border-l-0 first:pl-0 max-md:[&:nth-child(3)]:border-l-0 max-md:[&:nth-child(3)]:pl-0 max-md:[&:nth-child(n+3)]:mt-5',
            tone === 'light' ? 'border-night-line' : 'border-line',
          )}
        >
          <dt className={cx('text-[11px] tabular-nums', tone === 'light' ? 'text-night-muted' : 'text-muted')}>
            {pad2(i + 1)} <span className="sr-only">{it.label}</span>
          </dt>
          <dd className={cx('label-track', tone === 'light' ? 'text-white' : 'text-ink')}>{it.value}</dd>
        </div>
      ))}
    </Tag>
  )
}
