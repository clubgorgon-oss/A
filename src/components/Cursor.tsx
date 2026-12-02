import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react'
import { memo, useEffect, useRef, useState } from 'react'

import { timecode, useScrub } from '../lib/scrub'
import { usePointerFine } from '../lib/usePointerFine'
import { useReducedMotion } from '../lib/useReducedMotion'

/**
 * Two layers, one component.
 *
 * 1. THE KLN CURSOR (everywhere except over a film). The red wireframe globe from
 *    public/media/Common Cursor: one persistent animated element with three states, default 16px,
 *    hover 26px (links, buttons), click 14px (pressed). A five-second organic deformation cycle
 *    runs continuously; changing state only eases the size and the amplitude, so the cycle never
 *    restarts. Over form fields the visitor's own pointer is used. Absent on touch screens.
 *
 * 2. A FILM CURSOR (over a looping film). Each film wears its own small shape, taken from what that
 *    film is about. A frame opts in with:
 *      data-cursor-skin="globe | disc | reticle | glitch | viewfinder | tag | blade | mirror | no | keyline | plumb | ruler | none"
 *      data-cursor="Label"   (text the skin carries)
 *    The skin shows the film's live timecode while it is being scrubbed. "none" hands the pointer back.
 *
 * Speed: the native pointer is hidden from the moment the page loads (CSS, html.kln-cursor), the
 * element is moved with a direct transform (no animation loop between the mouse and the screen),
 * and switching between the globe and a film skin is instant.
 * Under reduced motion the globe stays but holds still, and the film skins are not used.
 */
type Skin = 'disc' | 'reticle' | 'glitch' | 'viewfinder' | 'tag' | 'blade' | 'mirror' | 'no' | 'keyline' | 'plumb' | 'ruler'
type Mode = 'default' | 'hover' | 'click'

const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace'
const TAG = { fontFamily: MONO, letterSpacing: '0.12em', background: 'rgb(0 0 0 / 0.82)', padding: '1px 6px' } as const
const INTERACTIVE = 'a[href], button, summary, [role="button"], [data-cursor-hover]'
const NATIVE = 'input, textarea, select, [contenteditable="true"], [data-cursor-skin="none"]'

type Motion = { heading: MotionValue<number>; reach: MotionValue<number>; vx: MotionValue<number>; speed: MotionValue<number> }

export function Cursor() {
  const fine = usePointerFine()
  const reduced = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const [skin, setSkin] = useState<Skin | null>(null)
  const [label, setLabel] = useState('')
  const [shown, setShown] = useState(false)
  const [down, setDown] = useState(false)
  const [hover, setHover] = useState(false)
  const [onRed, setOnRed] = useState(false)
  const scrub = useScrub()

  // Pointer travel, shared by the film skins: where it is heading, how fast, and how far to stretch.
  const heading = useMotionValue(0)
  const reachGoal = useMotionValue(18)
  const reach = useSpring(reachGoal, { stiffness: 320, damping: 24 })
  const rawVx = useMotionValue(0)
  const rawVy = useMotionValue(0)
  const vx = useSpring(rawVx, { stiffness: 220, damping: 22 })
  const vy = useSpring(rawVy, { stiffness: 220, damping: 22 })
  const speed = useTransform([vx, vy], ([a, b]: number[]) => Math.hypot(a, b))
  const travel: Motion = { heading, reach, vx, speed }

  useEffect(() => {
    if (!fine) return
    const root = document.documentElement
    root.classList.add('kln-cursor') // the native pointer is hidden from the start (see styles.css)
    const last = { x: 0, y: 0, timer: 0, seen: false }

    const look = (el: Element | null) => {
      const native = !!el?.closest(NATIVE)
      const f = !reduced && !native ? el?.closest<HTMLElement>('[data-cursor-skin]') : null
      const s = f?.dataset.cursorSkin
      // 'globe' = a film that keeps the common KLN cursor (the two KLN films on the home page).
      const own = !!s && s !== 'none' && s !== 'globe'
      setSkin(own ? (s as Skin) : null)
      setLabel(own ? (f?.dataset.cursor ?? '') : '')
      setHover(!native && !!el?.closest(INTERACTIVE))
      setOnRed(!!el?.closest('.bg-signal'))
      setShown(!native)
    }
    const move = (e: PointerEvent) => {
      const dx = e.clientX - last.x
      const dy = e.clientY - last.y
      last.x = e.clientX
      last.y = e.clientY
      if (box.current) box.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      if (!last.seen) {
        last.seen = true
        look(e.target as Element | null)
      }
      const sp = Math.hypot(dx, dy)
      if (sp > 1.5) {
        const target = (Math.atan2(dy, dx) * 180) / Math.PI
        const cur = heading.get()
        heading.set(cur + (((target - cur + 540) % 360) - 180) * 0.35)
        reachGoal.set(Math.min(64, 18 + sp * 3))
        rawVx.set(Math.max(-60, Math.min(60, dx)))
        rawVy.set(Math.max(-60, Math.min(60, dy)))
        window.clearTimeout(last.timer)
        last.timer = window.setTimeout(() => {
          reachGoal.set(18)
          rawVx.set(0)
          rawVy.set(0)
        }, 120)
      }
    }
    const over = (e: PointerEvent) => look(e.target as Element | null)
    // Scrolling moves the page under a still pointer: look again at what is under it.
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (last.seen) look(document.elementFromPoint(last.x, last.y))
      })
    }
    const leave = () => setShown(false)
    const enter = (e: PointerEvent) => look(e.target as Element | null)
    const dn = () => setDown(true)
    const up = () => setDown(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', dn)
    window.addEventListener('pointerup', up)
    root.addEventListener('pointerleave', leave)
    root.addEventListener('pointerenter', enter)
    return () => {
      root.classList.remove('kln-cursor')
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', dn)
      window.removeEventListener('pointerup', up)
      root.removeEventListener('pointerleave', leave)
      root.removeEventListener('pointerenter', enter)
    }
  }, [fine, reduced, heading, reachGoal, rawVx, rawVy])

  if (!fine) return null
  const mode: Mode = down ? 'click' : hover ? 'hover' : 'default'
  const arrows = scrub.dir > 0 ? '»' : scrub.dir < 0 ? '«' : '•'
  const readout = scrub.active ? `${timecode(scrub.t)} ${arrows}` : ''
  const onFilm = skin !== null
  return (
    <div ref={box} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[90] will-change-transform" style={{ visibility: shown ? 'visible' : 'hidden', transform: 'translate3d(-100px,-100px,0)' }}>
      {/* Never unmounted, so its five-second cycle is never restarted. Switching is instant. */}
      <div style={{ visibility: onFilm ? 'hidden' : 'visible' }}>
        <GlobeCursor mode={mode} still={reduced} ink={onRed ? '#0a0a0a' : 'var(--color-signal)'} />
      </div>
      {onFilm && (
        <div style={{ transform: `scale(${down ? 0.9 : 1})`, filter: 'drop-shadow(0 0 1px rgb(0 0 0 / 0.75))' }}>
          {skin === 'disc' && <Disc label={label} read={readout} turn={scrub.active ? scrub.t / (scrub.duration || 7) : 0} />}
          {skin === 'reticle' && <Reticle label={label} read={readout} turn={scrub.active ? scrub.t / (scrub.duration || 7) : 0} />}
          {skin === 'glitch' && <Glitch label={label} read={readout} m={travel} />}
          {skin === 'viewfinder' && <Viewfinder label={label} read={readout} frame={scrub.active ? Math.floor(scrub.t * 30) : null} />}
          {skin === 'tag' && <Tag label={label} read={readout} />}
          {skin === 'blade' && <Blade label={label} read={readout} m={travel} />}
          {skin === 'mirror' && <Mirror label={label} read={readout} m={travel} />}
          {skin === 'no' && <No label={label} read={readout} />}
          {skin === 'keyline' && <Keyline label={label} read={readout} />}
          {skin === 'plumb' && <Plumb label={label} read={readout} m={travel} />}
          {skin === 'ruler' && <Ruler label={label} read={readout} pos={scrub.active ? scrub.t / (scrub.duration || 7) : 0} />}
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// The KLN cursor: the globe from "Common Cursor", as one living element.

const SIZE: Record<Mode, number> = { default: 16, hover: 26, click: 14 }
const AMP: Record<Mode, number> = { default: 0.045, hover: 0.065, click: 0.03 }
// 23 latitude rings, exactly as drawn in kln-cursor-*.svg: rx = 44cos, ry = 17.1922cos, cy = 40.5sin, every 7.5°.
const RINGS = Array.from({ length: 23 }, (_, i) => {
  const t = ((i - 11) * 7.5 * Math.PI) / 180
  return { rx: 44 * Math.cos(t), ry: 17.1922 * Math.cos(t), cy: 40.5 * Math.sin(t) }
})
const CYCLE = 5 // seconds

const GlobeCursor = memo(function GlobeCursor({ mode, still, ink }: { mode: Mode; still: boolean; ink: string }) {
  const body = useRef<SVGGElement>(null)
  const rings = useRef<(SVGEllipseElement | null)[]>([])
  const goal = useRef({ amp: AMP.default, base: 1, still })
  goal.current = { amp: still ? 0 : AMP[mode], base: mode === 'click' ? 0.8 : 1, still }

  useEffect(() => {
    let raf = 0
    let prev = performance.now()
    let phase = 0
    let amp: number = AMP.default
    let base = 1
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000)
      prev = now
      const g = goal.current
      const k = 1 - Math.exp(-dt / 0.09) // ~250ms to settle between states
      amp += (g.amp - amp) * k
      base += (g.base - base) * k
      if (!g.still) phase += (dt / CYCLE) * Math.PI * 2
      const s = Math.sin(phase)
      body.current?.setAttribute('transform', `scale(${(base * (1 - amp * s)).toFixed(4)} ${(1 + amp * s).toFixed(4)})`)
      const f = 1 + 0.65 * amp * s
      rings.current.forEach((el, i) => el?.setAttribute('ry', (RINGS[i].ry * f).toFixed(4)))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const size = SIZE[mode]
  return (
    <svg
      viewBox="0 0 100 100"
      style={{ width: size, height: size, transform: 'translate(-50%, -50%)', transition: 'width 250ms cubic-bezier(0.22,1,0.36,1), height 250ms cubic-bezier(0.22,1,0.36,1)' }}
      className="block overflow-visible"
      fill="none"
      stroke={ink}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="translate(50 50)">
        <g ref={body}>
          {RINGS.map((r, i) => (
            <ellipse key={i} ref={(el) => void (rings.current[i] = el)} cx="0" cy={r.cy} rx={r.rx} ry={r.ry} />
          ))}
        </g>
      </g>
    </svg>
  )
})

// ---------------------------------------------------------------------------
// Film cursors. One per film, each taken from what that film does. All of them small.

function Label({ label, read, className = '' }: { label: string; read: string; className?: string }) {
  return (
    <span className={`absolute text-[9px] whitespace-nowrap text-white uppercase ${className}`} style={TAG}>
      {label} {read}
    </span>
  )
}

/** KLN Veil (front): the film runs white, red, black. A small disc in those three colours that turns with the film. */
function Disc({ label, read, turn }: { label: string; read: string; turn: number }) {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2" style={{ width: 34, height: 34 }}>
      <span
        className="round absolute inset-0 rounded-full"
        style={{
          background: 'conic-gradient(var(--color-ink) 0 33.34%, var(--color-signal) 33.34% 66.67%, #000 66.67% 100%)',
          boxShadow: '0 0 0 1px rgb(255 255 255 / 0.85), 0 0 0 2px rgb(0 0 0 / 0.5)',
          transform: `rotate(${turn * 720}deg)`,
          transition: 'transform 90ms linear',
        }}
      />
      <span className="round absolute top-1/2 left-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" style={{ boxShadow: '0 0 0 1px rgb(0 0 0 / 0.6)' }} />
      <Label label={label} read={read} className="top-full left-1/2 mt-2 -translate-x-1/2" />
    </div>
  )
}

/** KLN Veil (profile): the mark, held in a lens. A focus ring with four ticks and a red dashed ring that turns with the film. */
function Reticle({ label, read, turn }: { label: string; read: string; turn: number }) {
  const tick = 'absolute bg-white'
  return (
    <div className="-translate-x-1/2 -translate-y-1/2" style={{ width: 58, height: 58 }}>
      <span className="round absolute inset-[7px] rounded-full border border-white/85" />
      <svg viewBox="-29 -29 58 58" width="58" height="58" className="absolute inset-0" style={{ transform: `rotate(${turn * 360}deg)` }} fill="none">
        <circle r="21" stroke="var(--color-signal)" strokeWidth="2" strokeDasharray="22 11" />
      </svg>
      <span className={`${tick} top-0 left-1/2 h-[6px] w-px -translate-x-1/2`} />
      <span className={`${tick} bottom-0 left-1/2 h-[6px] w-px -translate-x-1/2`} />
      <span className={`${tick} top-1/2 left-0 h-px w-[6px] -translate-y-1/2`} />
      <span className={`${tick} top-1/2 right-0 h-px w-[6px] -translate-y-1/2`} />
      <span className="round absolute top-1/2 left-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal" />
      <Label label={label} read={read} className="top-full left-1/2 mt-1.5 -translate-x-1/2" />
    </div>
  )
}

/** Identity Withheld: the picture tears into colour channels. A ring splits into red and ivory ghosts that pull apart with speed, and slips sideways now and then. */
function Glitch({ label, read, m }: { label: string; read: string; m: Motion }) {
  const gap = useTransform(m.speed, (s) => 3 + Math.min(s, 40) * 0.3)
  const gapNeg = useTransform(gap, (g) => -g)
  const ring = 'round absolute top-1/2 left-1/2 size-[28px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px]'
  return (
    <div style={{ width: 0, height: 0 }}>
      <motion.span className={ring} style={{ x: gap, borderColor: 'var(--color-signal)' }} />
      <motion.span className={ring} style={{ x: gapNeg, borderColor: 'var(--color-ink)' }} />
      <span className={`${ring} kln-glitch`} style={{ borderColor: 'var(--color-signal-deep)' }} />
      <Label label={label} read={read} className="top-4 left-2" />
    </div>
  )
}

/** Contact Sheet: a frame marker with crop corners, a crosshair and the live frame number. */
function Viewfinder({ label, read, frame }: { label: string; read: string; frame: number | null }) {
  const c = 'absolute size-2.5 border-white'
  return (
    <div className="-translate-x-1/2 -translate-y-1/2" style={{ width: 64, height: 64 }}>
      <span className={`${c} top-0 left-0 border-t-[1.5px] border-l-[1.5px]`} />
      <span className={`${c} top-0 right-0 border-t-[1.5px] border-r-[1.5px]`} />
      <span className={`${c} bottom-0 left-0 border-b-[1.5px] border-l-[1.5px]`} />
      <span className={`${c} right-0 bottom-0 border-r-[1.5px] border-b-[1.5px]`} />
      <span className="absolute top-1/2 left-1/2 h-px w-2.5 -translate-x-1/2 bg-white" />
      <span className="absolute top-1/2 left-1/2 h-2.5 w-px -translate-y-1/2 bg-white" />
      <span className="absolute top-full left-1/2 mt-1.5 -translate-x-1/2 px-1.5 py-px text-[9px] whitespace-nowrap text-white uppercase" style={{ background: 'var(--color-signal)', fontFamily: MONO, letterSpacing: '0.08em', boxShadow: '0 0 0 1px #000' }}>
        {frame !== null ? `FR ${String(frame).padStart(3, '0')} ` : ''}
        {label} {read}
      </span>
    </div>
  )
}

/** Table Study: the red caption block the film prints ("HUSH", "TERMS"), carried on the pointer. */
function Tag({ label, read }: { label: string; read: string }) {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2">
      <div className="px-2.5 pt-1 pb-[3px] text-black" style={{ background: 'var(--color-signal)' }}>
        <div className="font-display text-[15px] leading-none whitespace-nowrap">{label}</div>
        {read && (
          <div className="mt-[3px] text-[8px] whitespace-nowrap uppercase" style={{ fontFamily: MONO, letterSpacing: '0.1em' }}>
            {read}
          </div>
        )}
      </div>
    </div>
  )
}

/** Black Label: the blade that cuts through the word. A slash across your line of travel, longer the faster you go. */
function Blade({ label, read, m }: { label: string; read: string; m: Motion }) {
  const rot = useTransform(m.heading, (h) => h + 90)
  return (
    <div style={{ width: 0, height: 0 }}>
      <motion.span
        className="absolute top-0 left-0 block h-[2px] -translate-x-1/2 -translate-y-1/2"
        style={{
          width: m.reach,
          rotate: rot,
          background: 'linear-gradient(90deg, rgb(253 41 24 / 0) 0%, var(--color-signal) 30%, #fff 50%, var(--color-signal) 70%, rgb(253 41 24 / 0) 100%)',
          boxShadow: '0 0 0 1px rgb(0 0 0 / 0.5), 0 0 8px 1px rgb(253 41 24 / 0.6)',
        }}
      />
      <span className="round absolute top-0 left-0 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      <Label label={label} read={read} className="top-3 left-3" />
    </div>
  )
}

/** No Equal: the figure and her double. Two brackets mirror each other and spread apart as you move. */
function Mirror({ label, read, m }: { label: string; read: string; m: Motion }) {
  const gap = useTransform(m.speed, (s) => 8 + Math.min(s, 40) * 0.6)
  const gapNeg = useTransform(gap, (g) => -g)
  const arc = 'round absolute top-1/2 left-1/2 h-8 w-3 -translate-y-1/2'
  return (
    <div style={{ width: 0, height: 0 }}>
      <motion.span className={arc} style={{ x: gapNeg, marginLeft: -6, borderLeft: '2.5px solid var(--color-signal)', borderRadius: '60% 0 0 60% / 50% 0 0 50%' }} />
      <motion.span className={arc} style={{ x: gap, marginLeft: -6, borderRight: '2.5px solid var(--color-ink)', borderRadius: '0 60% 60% 0 / 0 50% 50% 0' }} />
      <span className="absolute top-0 left-0 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-white" />
      <Label label={label} read={read} className="top-6 left-1/2 -translate-x-1/2" />
    </div>
  )
}

/** Not For Everyone: she raises her hand to say no. A prohibition ring that pulses. */
function No({ label, read }: { label: string; read: string }) {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2" style={{ width: 30, height: 30 }}>
      <span className="round kln-pulse absolute inset-0 rounded-full border-2" style={{ borderColor: 'var(--color-signal)', boxShadow: '0 0 0 1px rgb(0 0 0 / 0.55)' }} />
      <span className="absolute top-1/2 left-1/2 h-[2px] w-[26px] -translate-x-1/2 -translate-y-1/2 -rotate-45" style={{ background: 'var(--color-signal)', boxShadow: '0 0 0 1px rgb(0 0 0 / 0.55)' }} />
      <Label label={label} read={read} className="top-1/2 left-full ml-2 -translate-y-1/2" />
    </div>
  )
}

/** Composure: the portrait's thin rectangular keyline. */
function Keyline({ label, read }: { label: string; read: string }) {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 border border-white/90" style={{ width: 52, height: 68 }}>
      <Label label={label} read={read} className="top-full left-0 mt-1.5" />
    </div>
  )
}

/** Poise: seated, perfectly still. A plumb line that swings when you move and settles when you stop. */
function Plumb({ label, read, m }: { label: string; read: string; m: Motion }) {
  const target = useTransform(m.vx, (v) => Math.max(-50, Math.min(50, -v * 1.6)))
  const swing = useSpring(target, { stiffness: 70, damping: 5, mass: 1 })
  return (
    <div style={{ width: 0, height: 0 }}>
      <motion.div className="absolute top-0 left-0" style={{ rotate: swing, transformOrigin: '0 0' }}>
        <span className="absolute top-0 left-0 block h-[38px] w-px -translate-x-1/2 bg-white/90" />
        <span className="absolute top-[36px] left-0 block size-2 -translate-x-1/2 rotate-45" style={{ background: 'var(--color-signal)', boxShadow: '0 0 0 1px #fff' }} />
      </motion.div>
      <span className="round absolute top-0 left-0 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      <Label label={label} read={read} className="top-0 left-3" />
    </div>
  )
}

/** Presence: standing at full height. A measuring rule whose red marker climbs as the film runs. */
function Ruler({ label, read, pos }: { label: string; read: string; pos: number }) {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2" style={{ width: 16, height: 56 }}>
      <span className="absolute inset-y-0 left-1/2 w-px bg-white/90" />
      <span className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-full" style={{ backgroundImage: 'repeating-linear-gradient(to bottom, #fff 0 1px, transparent 1px 7px)', opacity: 0.9 }} />
      <span className="absolute top-0 left-1/2 h-px w-3.5 -translate-x-1/2 bg-white" />
      <span className="absolute bottom-0 left-1/2 h-px w-3.5 -translate-x-1/2 bg-white" />
      <span className="absolute left-1/2 h-[2px] w-4 -translate-x-1/2" style={{ top: `${(1 - pos) * 100}%`, background: 'var(--color-signal)', boxShadow: '0 0 6px 1px rgb(253 41 24 / 0.8)' }} />
      <Label label={label} read={read} className="top-1/2 left-full ml-2 -translate-y-1/2" />
    </div>
  )
}
