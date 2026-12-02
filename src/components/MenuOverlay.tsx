import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'

import { NAV, SITE } from '../content'
import { IconButton } from './Button'
import { useFocusTrap } from './Modal'
import { Wordmark } from './Wordmark'

/** Full-screen black menu, opened by the three-line button. */
export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return createPortal(<AnimatePresence>{open && <Panel onClose={onClose} />}</AnimatePresence>, document.body)
}

function Panel({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(true, ref, onClose)
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
      className="on-dark fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-night text-white"
    >
      <div className="container-page flex h-20 shrink-0 items-center justify-between">
        <Wordmark tone="light" onClick={onClose} />
        <IconButton tone="glass" aria-label="Close menu" onClick={onClose}>
          <X className="size-5" />
        </IconButton>
      </div>
      <div className="container-page grid flex-1 gap-12 pt-6 pb-10 lg:grid-cols-[1.6fr_1fr]">
        <nav aria-label="Main">
          <ul className="flex flex-col">
            {[{ to: '/', label: 'Home' }, ...NAV].map((n, i) => (
              <motion.li
                key={n.to}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-night-line"
              >
                <Link
                  to={n.to}
                  onClick={onClose}
                  className="group/mi flex items-baseline gap-5 py-3 font-display text-[clamp(2.5rem,1.5rem+4vw,5.25rem)] text-white transition-colors hover:text-signal"
                >
                  <span className="font-sans text-[13px] tracking-normal text-night-muted tabular-nums">{String(i).padStart(2, '0')}</span>
                  {n.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col justify-end gap-10">
          {SITE.offices.map((o) => (
            <div key={o.city}>
              <p className="flex items-center gap-2 label-track text-night-muted">
                {o.city}
              </p>
              <address className="mt-3 text-[15px] leading-relaxed text-white not-italic">
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
          ))}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center">
              {SITE.email}
            </a>
            <Link to="/privacy" onClick={onClose} className="link-underline inline-flex min-h-10 items-center text-night-muted hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
