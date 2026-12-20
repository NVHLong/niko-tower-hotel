import { useEffect, useState } from 'react'
import { useBooking } from '../context/BookingContext'

interface ChapterMarker {
  readonly id: string
  readonly label: string
}

const CHAPTER_MARKERS: readonly ChapterMarker[] = [
  { id: 'the-tower', label: 'I · TOWER' },
  { id: 'suites', label: 'II · SUITES' },
  { id: 'materials', label: 'III · ATELIER' },
  { id: 'light', label: 'IV · LIGHT' },
  { id: 'hospitality', label: 'V · QUIET' },
]

/**
 * Architectural registration grid (3 hairline verticals across editorial chapters)
 * + right-edge Scroll Elevation Line (desktop >1200px, auto-hidden when drawers open).
 */
export function ArchitecturalBackdrop() {
  const { viewState } = useBooking()
  const [scrollRatio, setScrollRatio] = useState(0)
  const [activeLabel, setActiveLabel] = useState(CHAPTER_MARKERS[0].label)

  useEffect(() => {
    if (typeof window === 'undefined') return
    let rafId: number | null = null

    const update = () => {
      rafId = null
      const doc = document.documentElement
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll))
      setScrollRatio(ratio)

      const pivot = window.innerHeight * 0.42
      let current = CHAPTER_MARKERS[0].label
      for (const marker of CHAPTER_MARKERS) {
        const el = document.getElementById(marker.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= pivot) {
          current = marker.label
        }
      }
      setActiveLabel(current)
    }

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  const hideElevationLine = viewState !== 'hero'

  return (
    <>
      {/* 3 ultra-fine architectural vertical registration lines across editorial chapters */}
      <div className="arch-registration-grid" aria-hidden="true">
        <span className="arch-registration-grid__line arch-registration-grid__line--1" />
        <span className="arch-registration-grid__line arch-registration-grid__line--2" />
        <span className="arch-registration-grid__line arch-registration-grid__line--3" />
      </div>

      {/* Right-edge Scroll Elevation Line (desktop >1200px, z-index: 20 < 30) */}
      <aside
        className="scroll-elevation-line"
        data-hidden={hideElevationLine ? 'true' : 'false'}
        aria-hidden="true"
      >
        <span className="scroll-elevation-line__label">{activeLabel}</span>
        <span className="scroll-elevation-line__track">
          <span
            className="scroll-elevation-line__fill"
            style={{ transform: `scaleY(${scrollRatio.toFixed(4)})` }}
          />
        </span>
      </aside>
    </>
  )
}
