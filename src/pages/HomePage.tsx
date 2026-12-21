import { useCallback, useEffect, useRef, useState } from 'react'
import { ArchitecturalBackdrop } from '../components/ArchitecturalBackdrop'
import { AltitudeTimelineChapter } from '../components/chapters/AltitudeTimelineChapter'
import { AnatomyOfLightChapter } from '../components/chapters/AnatomyOfLightChapter'
import { MaterialAtelierChapter } from '../components/chapters/MaterialAtelierChapter'
import { MonolithColophon } from '../components/chapters/MonolithColophon'
import { QuietHospitalityChapter } from '../components/chapters/QuietHospitalityChapter'
import '../components/chapters/EditorialChapters.css'
import { OpeningCinematic } from '../components/OpeningCinematic'
import type { IntroPhase } from '../components/OpeningCinematic'
import { SpatialHeroExplorer } from '../components/SpatialHeroExplorer'
import { useBooking } from '../context/BookingContext'
import { NIKO_BUILDING_PROTOTYPE } from '../data/buildingPrototype'
import { MASTER_FLOOR_REGISTRY } from '../data/masterFloors'

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function shouldPlayIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return false
  return !prefersReducedMotion()
}

export function HomePage() {
  const { closeFloor } = useBooking()
  const [introPhase, setIntroPhase] = useState<IntroPhase>(() =>
    shouldPlayIntroOnLoad() ? 'darkness' : 'done',
  )
  const [introLitCount, setIntroLitCount] = useState(0)
  const [introRunId, setIntroRunId] = useState(0)
  const [introSkipped, setIntroSkipped] = useState(false)
  const timersRef = useRef<number[]>([])

  const clearIntroTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }, [])

  const handleSkipIntro = useCallback(() => {
    clearIntroTimers()
    setIntroLitCount(0)
    setIntroSkipped(true)
    setIntroPhase('done')
  }, [clearIntroTimers])

  const handleReplayIntro = useCallback(() => {
    closeFloor()
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    const heroEl = document.getElementById('the-tower')
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'auto', block: 'start' })
    }

    if (prefersReducedMotion()) {
      return
    }

    clearIntroTimers()
    setIntroSkipped(false)
    setIntroLitCount(0)
    setIntroPhase('darkness')
    setIntroRunId((n) => n + 1)
  }, [clearIntroTimers, closeFloor])

  // Lock body scroll ONLY while introPhase !== 'done', always restoring on cleanup
  useEffect(() => {
    if (introPhase === 'done') return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [introPhase])

  // 6-Scene Architectural Awakening timeline (~4.35s total)
  useEffect(() => {
    if (introPhase !== 'darkness') return

    clearIntroTimers()
    const schedule = (ms: number, fn: () => void) => {
      const id = window.setTimeout(fn, ms)
      timersRef.current.push(id)
    }

    // Scene 02 — The Tower Emerges (0.6s)
    schedule(600, () => setIntroPhase('emerge'))

    // Scene 03 — Golden Illumination bottom-up 01 -> 05 (1.3s..2.3s, 170ms stagger)
    schedule(1300, () => {
      setIntroPhase('illuminate')
      setIntroLitCount(1)
    })
    schedule(1470, () => setIntroLitCount(2))
    schedule(1640, () => setIntroLitCount(3))
    schedule(1810, () => setIntroLitCount(4))
    schedule(1980, () => setIntroLitCount(5))

    // Scene 04 — Architectural Reveal: optical pull-back 1.18 -> 1.0 (2.3s)
    schedule(2300, () => {
      setIntroLitCount(0)
      setIntroPhase('reveal')
    })

    // Scene 05 — Brand Reveal (3.15s)
    schedule(3150, () => setIntroPhase('brand'))

    // Scene 06 — Enter the Experience (3.85s -> done at 4.55s for smooth mobile settle)
    schedule(3850, () => setIntroPhase('enter'))
    schedule(4550, () => {
      setIntroPhase('done')
    })

    return () => clearIntroTimers()
  }, [introRunId, clearIntroTimers])

  return (
    <main className="app-shell">
      <OpeningCinematic phase={introPhase} onSkip={handleSkipIntro} />

      <SpatialHeroExplorer
        config={NIKO_BUILDING_PROTOTYPE}
        floorRegistry={MASTER_FLOOR_REGISTRY}
        introPhase={introPhase}
        introLitCount={introLitCount}
        introSkipped={introSkipped}
      />

      <div className="editorial-chapters">
        <ArchitecturalBackdrop />
        <AltitudeTimelineChapter
          config={NIKO_BUILDING_PROTOTYPE}
          floorRegistry={MASTER_FLOOR_REGISTRY}
        />
        <MaterialAtelierChapter />
        <AnatomyOfLightChapter />
        <QuietHospitalityChapter />
        <MonolithColophon onReplayIntro={handleReplayIntro} />
      </div>
    </main>
  )
}
