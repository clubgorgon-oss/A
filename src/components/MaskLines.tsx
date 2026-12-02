import { motion } from 'motion/react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** Lines of display type that rise out of a mask, one after another. */
export function MaskLines({ lines, className, delay = 0, onView = false }: { lines: { text: ReactNode; className?: string }[]; className?: string; delay?: number; onView?: boolean }) {
  const anim = onView ? { whileInView: { y: 0 }, viewport: { once: true, margin: '0px 0px -10% 0px' } } : { animate: { y: 0 } }
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className={cx('block overflow-hidden pb-[0.08em] -mb-[0.08em]', className)}>
          <motion.span className={cx('block', l.className)} initial={{ y: '105%' }} {...anim} transition={{ duration: 0.9, delay: delay + i * 0.11, ease: [0.22, 1, 0.36, 1] }}>
            {l.text}
          </motion.span>
        </span>
      ))}
    </>
  )
}
