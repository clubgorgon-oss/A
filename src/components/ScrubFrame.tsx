import { useEffect, useRef } from 'react'

import { cx } from '../lib/cx'
import { scrubStore } from '../lib/scrub'
import { usePointerFine } from '../lib/usePointerFine'
import { useReducedMotion } from '../lib/useReducedMotion'

type Film = { video: string; skin: string; label: string }

/**
 * A film you steer with the mouse, by movement (a jog wheel). While the pointer
 * is over the frame the film stops playing and travels with the pointer:
 * move right or down and it runs forward, move left or up and it runs backward,
 * stop moving and it stops. Sweeping the pointer across the frame's full width
 * is one full pass of the film; it loops, so you can keep going either way.
 * Nothing jumps when you enter. Leave and it plays on from where you stopped.
 * The cursor shows the timecode and direction (see Cursor); there is no on-page timeline. Touch screens and reduced motion get
 * the plain loop / poster.
 *
 * The frame is exactly 16:9, as the films are cut: nothing is laid over them.
 */
export function ScrubFrame({ film, eager = false, className, frameClassName }: { film: Film; eager?: boolean; className?: string; frameClassName?: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const fine = usePointerFine()
  const reduced = useReducedMotion()
  const s = useRef({ over: false, target: 0, cur: 0, visible: false, x: 0, y: 0, last: 0 })

  // Play while on screen (unless being scrubbed); keep the timeline in step.
  useEffect(() => {
    const v = video.current
    const f = frame.current
    if (!v || !f || reduced) return
    let raf = 0
    const tick = (now: number) => {
      const st = s.current
      const dt = Math.min(0.25, Math.max(0.001, (now - (st.last || now)) / 1000))
      st.last = now
      const dur = v.duration || 7
      if (st.over) {
        // Ease toward the pointer's time. Cheap, and smooth in both directions.
        // Time-based easing (about 70 ms to catch up), so it feels the same at any frame rate.
        st.cur += (st.target - st.cur) * (1 - Math.exp(-dt / 0.07))
        const t = ((st.cur % dur) + dur) % dur // loops both ways
        if (Math.abs(v.currentTime - t) > 0.012) v.currentTime = t
        const dir = st.target - st.cur > 0.03 ? 1 : st.target - st.cur < -0.03 ? -1 : 0
        scrubStore.set({ active: true, t, duration: dur, dir })
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        s.current.visible = e.isIntersecting
        if (e.isIntersecting) {
          if (!s.current.over) void v.play().catch(() => {})
          raf = requestAnimationFrame(tick)
        } else {
          v.pause()
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0.15 },
    )
    io.observe(f)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  const onMove = (e: React.PointerEvent) => {
    const f = frame.current
    const v = video.current
    if (!f || !v || !s.current.over) return
    const st = s.current
    const r = f.getBoundingClientRect()
    // Movement, not position: right/down add time, left/up take it away.
    const dt = ((e.clientX - st.x) + (e.clientY - st.y)) / r.width
    st.x = e.clientX
    st.y = e.clientY
    st.target += dt * (v.duration || 7)
  }
  const onEnter = (e: React.PointerEvent) => {
    const v = video.current
    if (!v) return
    const st = s.current
    st.over = true
    st.last = 0
    st.cur = v.currentTime
    st.target = v.currentTime
    st.x = e.clientX
    st.y = e.clientY
    v.pause()
  }
  const onLeave = () => {
    const v = video.current
    s.current.over = false
    scrubStore.set({ active: false, dir: 0 })
    if (v && s.current.visible) void v.play().catch(() => {})
  }

  const handlers = fine && !reduced ? { onPointerEnter: onEnter, onPointerMove: onMove, onPointerLeave: onLeave } : {}

  return (
    <div className={className}>
      <div
        ref={frame}
        data-cursor-skin={film.skin}
        data-cursor={film.label}
        className={cx('relative aspect-video w-full overflow-hidden bg-night-2', frameClassName)}
        {...handlers}
      >
        {/* Reduced motion: the same film, held on one frame (never played). */}
        <video ref={video} className="size-full object-cover" src={reduced ? `${film.video}#t=0.6` : film.video} muted loop={!reduced} playsInline preload={eager ? 'auto' : 'metadata'} aria-hidden tabIndex={-1} />
      </div>
    </div>
  )
}
