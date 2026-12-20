import { useEffect, useRef, useState } from 'react'

export interface UseRevealOptions {
  readonly threshold?: number
  readonly rootMargin?: string
}

/**
 * Lightweight IntersectionObserver scroll-reveal hook.
 * Respects `prefers-reduced-motion: reduce` and triggers once to avoid flicker.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLElement>({
  threshold = 0.14,
  rootMargin = '0px 0px -6% 0px',
}: UseRevealOptions = {}) {
  const ref = useRef<T | null>(null)
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    if (typeof IntersectionObserver === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (isVisible) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [isVisible, threshold, rootMargin])

  return { ref, isVisible } as const
}
