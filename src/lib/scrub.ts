import { useSyncExternalStore } from 'react'

/**
 * Shared state between a film being scrubbed (ScrubFrame) and the cursor that
 * is drawn around it (Cursor): the cursor shows the live timecode and the
 * direction the film is travelling.
 */
export type ScrubState = { active: boolean; t: number; duration: number; dir: -1 | 0 | 1 }

let state: ScrubState = { active: false, t: 0, duration: 7, dir: 0 }
const subs = new Set<() => void>()

export const scrubStore = {
  get: () => state,
  set(next: Partial<ScrubState>) {
    const merged = { ...state, ...next }
    if (merged.active === state.active && merged.dir === state.dir && Math.abs(merged.t - state.t) < 0.05 && merged.duration === state.duration) return
    state = merged
    subs.forEach((f) => f())
  },
  subscribe(f: () => void) {
    subs.add(f)
    return () => subs.delete(f)
  },
}

export const useScrub = () => useSyncExternalStore(scrubStore.subscribe, scrubStore.get)

/** 3.27 -> "00:03.2" */
export function timecode(t: number) {
  const s = Math.max(0, t)
  const m = Math.floor(s / 60)
  return `${String(m).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}.${Math.floor((s % 1) * 10)}`
}
