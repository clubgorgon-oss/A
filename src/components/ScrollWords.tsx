import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'

import { useReducedMotion } from '../lib/useReducedMotion'

/** A statement whose words light up one by one as you scroll through it. */
export function ScrollWords({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.82', 'end 0.55'] })
  const words = children.split(' ')
  if (reduced) return <p className={className}>{children}</p>
  return (
    <p ref={ref} className={className} aria-label={children}>
      {words.map((w, i) => (
        <Word key={`${w}-${i}`} p={scrollYProgress} a={i / words.length} b={(i + 1) / words.length}>
          {w}
        </Word>
      ))}
    </p>
  )
}

function Word({ p, a, b, children }: { p: MotionValue<number>; a: number; b: number; children: string }) {
  const o = useTransform(p, [a, b], [0.16, 1])
  return (
    <>
      <motion.span aria-hidden style={{ opacity: o }}>
        {children}
      </motion.span>{' '}
    </>
  )
}
