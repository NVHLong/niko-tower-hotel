import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

/**
 * Tracks normalized scroll progress (0..1) of an element through the viewport
 * using a passive scroll listener throttled by requestAnimationFrame.
 * Returns `1` statically when `prefers-reduced-motion: reduce` is enabled.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState<number>(() => {
    if (typeof window === 'undefined') return 0
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return
    }

    let rafId: number | null = null

    const measure = () => {
      rafId = null
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const total = vh + rect.height
      if (total <= 0) return
      const raw = (vh - rect.top) / total
      const clamped = Math.max(0, Math.min(1, raw))
      setProgress((prev) => (Math.abs(prev - clamped) > 0.004 ? clamped : prev))
    }

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(measure)
      }
    }

    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ref])

  return progress
}
