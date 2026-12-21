import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { useBooking } from '../context/BookingContext'
import { getLocalTodayIso } from '../services/bookingService'
import type {
  BuildingExplorerConfig,
  BuildingFloorBand,
} from '../types/building'
import type { MasterFloorOverviewConfig } from '../types/floor'
import { assetUrl } from '../utils/assetUrl'
import { BookingDrawer } from './BookingDrawer'
import { FloorFloatingWindow } from './FloorFloatingWindow'
import { NikoLogo } from './NikoLogo'
import type { IntroPhase } from './OpeningCinematic'
import './SpatialHeroExplorer.css'

// Toggle to `true` once `public/media/exterior-floor-selector-2k.webp` (2560x1440) is added
export const HERO_2K_READY = false

const HERO_PLATE_1600_SRC = assetUrl('media/exterior-floor-selector.webp')
const HERO_PLATE_SRCSET = HERO_2K_READY
  ? `${HERO_PLATE_1600_SRC} 1600w, ${assetUrl('media/exterior-floor-selector-2k.webp')} 2560w`
  : undefined

export interface SpatialHeroExplorerProps {
  readonly config: BuildingExplorerConfig
  readonly floorRegistry: Readonly<Record<string, MasterFloorOverviewConfig>>
  readonly introPhase: IntroPhase
  readonly introLitCount: number
  readonly introSkipped?: boolean
}

interface ConnectorCoords {
  readonly x1: number
  readonly y1: number
  readonly x2: number
  readonly y2: number
  readonly midX: number
}

export function SpatialHeroExplorer({
  config,
  floorRegistry,
  introPhase,
  introLitCount,
  introSkipped = false,
}: SpatialHeroExplorerProps) {
  const {
    checkIn,
    checkOut,
    guests,
    selectedFloorId,
    activeZoneId,
    viewState,
    setCheckIn,
    setCheckOut,
    setGuests,
    selectFloor,
    selectZone,
    closeFloor,
    openBookingDrawer,
  } = useBooking()

  const [hoveredMasterId, setHoveredMasterId] = useState<string | null>(null)
  const [focusedMasterId, setFocusedMasterId] = useState<string | null>(null)
  const [hasInteractedWithTower, setHasInteractedWithTower] = useState(false)
  const [firstRunHintReady, setFirstRunHintReady] = useState(false)
  const [inspectBand, setInspectBand] = useState<BuildingFloorBand | null>(null)
  const [connector, setConnector] = useState<ConnectorCoords | null>(null)

  const todayIso = getLocalTodayIso()
  const heroRef = useRef<HTMLElement | null>(null)
  const parallaxRef = useRef<HTMLDivElement | null>(null)
  const inspectPillRef = useRef<HTMLDivElement | null>(null)
  const windowRef = useRef<HTMLElement | null>(null)
  const anchorRefs = useRef<Record<string, SVGCircleElement | null>>({})

  // Unified solid pointer parallax (±8px X, ±5px Y, zero 3D tilt)
  const pointerTargetRef = useRef({ x: 0, y: 0 })
  const pointerCurrRef = useRef({ x: 0, y: 0 })
  const pointerRafRef = useRef<number | null>(null)

  const isIntroRunning = introPhase !== 'done'
  const isChromeVisible = introPhase === 'enter' || introPhase === 'done'
  const isCameraCloseup =
    introPhase === 'darkness' ||
    introPhase === 'emerge' ||
    introPhase === 'illuminate'
  const isDarknessScrim = introPhase === 'darkness'
  const isSpotlightScrim =
    introPhase === 'emerge' || introPhase === 'illuminate'

  const isFloorOpen =
    !isIntroRunning &&
    (viewState === 'floor_open' || viewState === 'zone_detail')

  const activeFloorConfig: MasterFloorOverviewConfig =
    (selectedFloorId && floorRegistry[selectedFloorId]) ||
    floorRegistry['master-01']

  const firstAvailableBand =
    [...config.bands].reverse().find((b) => b.status === 'available') ??
    config.bands[config.bands.length - 1]

  const activeBand =
    config.bands.find((b) => b.masterFloorId === selectedFloorId) ??
    firstAvailableBand

  // Ordered ascending 01 -> 05 for mobile Prev / Next suite navigation
  const ascendingBands = [...config.bands].reverse()
  const activeAscendingIdx = ascendingBands.findIndex(
    (b) => b.masterFloorId === activeFloorConfig.id,
  )
  const prevBand =
    activeAscendingIdx > 0 ? ascendingBands[activeAscendingIdx - 1] : null
  const nextBand =
    activeAscendingIdx >= 0 && activeAscendingIdx < ascendingBands.length - 1
      ? ascendingBands[activeAscendingIdx + 1]
      : null

  const showFirstRunHint =
    !isIntroRunning &&
    viewState === 'hero' &&
    !hasInteractedWithTower &&
    firstRunHintReady

  const markTowerInteracted = useCallback(() => {
    setHasInteractedWithTower((prev) => (prev ? prev : true))
  }, [])

  // Delay gentle first-run hint (~450ms) once intro finishes so transition into hero feels calm
  useEffect(() => {
    if (isIntroRunning || viewState !== 'hero' || hasInteractedWithTower) {
      setFirstRunHintReady(false)
      return
    }
    const timer = window.setTimeout(() => {
      setFirstRunHintReady(true)
    }, 450)
    return () => window.clearTimeout(timer)
  }, [isIntroRunning, viewState, hasInteractedWithTower])

  // Hide desktop inspect cursor pill whenever leaving hero or running intro
  useEffect(() => {
    if (isIntroRunning || viewState !== 'hero') {
      setInspectBand(null)
    }
  }, [isIntroRunning, viewState])

  const highlightedMasterId = isIntroRunning
    ? null
    : (hoveredMasterId ??
      focusedMasterId ??
      (isFloorOpen ? selectedFloorId : null))
  const hasActiveBand = highlightedMasterId !== null

  const highlightedBand =
    config.bands.find((b) => b.masterFloorId === highlightedMasterId) ?? null
  const highlightedIndex = highlightedBand
    ? config.bands.findIndex((b) => b.id === highlightedBand.id)
    : -1

  // Preserve last hovered/focused band so editorial readout crossfade stays graceful
  const lastReadoutBandRef = useRef<BuildingFloorBand>(activeBand)
  if (highlightedBand) {
    lastReadoutBandRef.current = highlightedBand
  }
  const readoutBand = highlightedBand ?? lastReadoutBandRef.current

  const originX = (activeBand.anchor.x / config.viewBoxWidth) * 100
  const originY = (activeBand.anchor.y / config.viewBoxHeight) * 100

  // Bottom-up floor index lookup for Scene 03 sequential illumination (01 -> 05)
  const totalBands = config.bands.length

  const startPointerLoop = useCallback(() => {
    if (pointerRafRef.current !== null) return

    const step = () => {
      const node = parallaxRef.current
      if (!node) {
        pointerRafRef.current = null
        return
      }

      const curr = pointerCurrRef.current
      const target = pointerTargetRef.current
      const ease = 0.07

      curr.x += (target.x - curr.x) * ease
      curr.y += (target.y - curr.y) * ease

      node.style.setProperty('--hero-px', `${curr.x.toFixed(2)}px`)
      node.style.setProperty('--hero-py', `${curr.y.toFixed(2)}px`)

      if (
        Math.abs(target.x - curr.x) < 0.02 &&
        Math.abs(target.y - curr.y) < 0.02
      ) {
        curr.x = target.x
        curr.y = target.y
        node.style.setProperty('--hero-px', `${curr.x.toFixed(2)}px`)
        node.style.setProperty('--hero-py', `${curr.y.toFixed(2)}px`)
        pointerRafRef.current = null
        return
      }

      pointerRafRef.current = window.requestAnimationFrame(step)
    }

    pointerRafRef.current = window.requestAnimationFrame(step)
  }, [])

  // Lerp pointer parallax smoothly back to (0, 0) whenever leaving hero or running intro
  useEffect(() => {
    if (isIntroRunning || viewState !== 'hero') {
      pointerTargetRef.current = { x: 0, y: 0 }
      startPointerLoop()
    }
  }, [isIntroRunning, viewState, startPointerLoop])

  useEffect(() => {
    return () => {
      if (pointerRafRef.current !== null) {
        window.cancelAnimationFrame(pointerRafRef.current)
      }
    }
  }, [])

  // Gentle Scroll Parallax (0px -> +36px as user scrolls past Hero, passive + rAF throttle)
  useEffect(() => {
    if (typeof window === 'undefined' || isIntroRunning) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      parallaxRef.current?.style.setProperty('--hero-sy', '0px')
      return
    }

    let rafId: number | null = null
    const updateScrollParallax = () => {
      rafId = null
      const heroEl = heroRef.current
      const parallaxEl = parallaxRef.current
      if (!heroEl || !parallaxEl) return
      const rect = heroEl.getBoundingClientRect()
      const heroH = Math.max(1, rect.height)
      const ratio = Math.max(0, Math.min(1, -rect.top / heroH))
      parallaxEl.style.setProperty('--hero-sy', `${(ratio * 36).toFixed(2)}px`)
    }

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollParallax)
      }
    }

    updateScrollParallax()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [isIntroRunning])

  const handleHeroPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (
      isIntroRunning ||
      viewState !== 'hero' ||
      event.pointerType === 'touch'
    ) {
      return
    }
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2

    pointerTargetRef.current = {
      x: -normX * 8,
      y: -normY * 5,
    }
    startPointerLoop()
  }

  const handleHeroPointerLeave = () => {
    pointerTargetRef.current = { x: 0, y: 0 }
    startPointerLoop()
    setInspectBand(null)
  }

  const updateInspectPillPos = (event: PointerEvent<SVGGElement>) => {
    const pill = inspectPillRef.current
    if (!pill) return
    const x = Math.min(event.clientX + 16, window.innerWidth - 160)
    const y = Math.max(76, Math.min(event.clientY - 14, window.innerHeight - 60))
    pill.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }

  // Measure SVG hairline connector between active floor band right edge and gallery drawer left edge (>1024px)
  const updateConnector = useCallback(() => {
    if (
      typeof window === 'undefined' ||
      window.innerWidth <= 1024 ||
      !isFloorOpen ||
      !selectedFloorId
    ) {
      setConnector(null)
      return
    }

    const anchorEl = anchorRefs.current[selectedFloorId]
    const winEl = windowRef.current
    if (!anchorEl || !winEl) {
      setConnector(null)
      return
    }

    const anchorRect = anchorEl.getBoundingClientRect()
    const winRect = winEl.getBoundingClientRect()
    if (winRect.width === 0 || anchorRect.width === 0) {
      setConnector(null)
      return
    }

    const x1 = anchorRect.left + anchorRect.width / 2
    const y1 = anchorRect.top + anchorRect.height / 2
    const x2 = winRect.left
    const y2 = Math.min(Math.max(y1, winRect.top + 64), winRect.bottom - 64)
    const midX = x1 + (x2 - x1) * 0.48

    if (x2 > x1 + 12) {
      setConnector({ x1, y1, x2, y2, midX })
    } else {
      setConnector(null)
    }
  }, [isFloorOpen, selectedFloorId])

  useEffect(() => {
    if (!isFloorOpen) {
      setConnector(null)
      return
    }

    let rafId = 0
    const start = performance.now()
    const trackDuringTransition = (now: number) => {
      updateConnector()
      if (now - start < 920) {
        rafId = window.requestAnimationFrame(trackDuringTransition)
      }
    }
    rafId = window.requestAnimationFrame(trackDuringTransition)

    const onResize = () => updateConnector()
    window.addEventListener('resize', onResize)

    let resizeObserver: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined' && windowRef.current) {
      resizeObserver = new ResizeObserver(() => updateConnector())
      resizeObserver.observe(windowRef.current)
    }

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      resizeObserver?.disconnect()
    }
  }, [isFloorOpen, updateConnector])

  const handleBandClick = (band: BuildingFloorBand) => {
    if (isIntroRunning || band.status !== 'available') return
    if (!floorRegistry[band.masterFloorId]) return
    markTowerInteracted()
    setHoveredMasterId(null)
    setInspectBand(null)
    selectFloor(band.masterFloorId)
  }

  const handleBandKeyDown = (
    event: KeyboardEvent<SVGGElement>,
    band: BuildingFloorBand,
  ) => {
    if (isIntroRunning || band.status !== 'available') return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleBandClick(band)
    }
  }

  const handleFindSuite = () => {
    if (floorRegistry['master-01']) {
      selectFloor('master-01')
    } else {
      openBookingDrawer()
    }
  }

  const scrollToChapter = (id: string) => {
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="the-tower"
      ref={heroRef}
      className="spatial-hero"
      data-view-state={viewState}
      data-intro-phase={introPhase}
      data-chrome-visible={isChromeVisible ? 'true' : 'false'}
      data-intro-skipped={introSkipped ? 'true' : 'false'}
      aria-label="NIKO Tower Spatial Explorer"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
    >
      {/* Minimalist Floating Top Bar */}
      <header className="spatial-topbar">
        <button
          type="button"
          className="spatial-topbar__brand"
          onClick={() => {
            closeFloor()
            scrollToChapter('the-tower')
          }}
          aria-label="NIKO TOWER — Return to exterior view"
        >
          <NikoLogo variant="gold" height={34} />
          <span className="spatial-topbar__wordmark">NIKO TOWER</span>
        </button>

        <nav className="spatial-topbar__nav" aria-label="Primary navigation">
          <button
            type="button"
            className="spatial-topbar__link"
            data-active={viewState === 'hero' ? 'true' : 'false'}
            onClick={() => {
              closeFloor()
              scrollToChapter('the-tower')
            }}
          >
            The Tower
          </button>
          <button
            type="button"
            className="spatial-topbar__link"
            data-active={isFloorOpen ? 'true' : 'false'}
            onClick={() => {
              if (isFloorOpen) closeFloor()
              scrollToChapter('suites')
            }}
          >
            Suites
          </button>
          <button
            type="button"
            className="spatial-topbar__link spatial-topbar__link--optional"
            onClick={() => {
              if (isFloorOpen) closeFloor()
              scrollToChapter('materials')
            }}
          >
            Materials
          </button>
          <button
            type="button"
            className="spatial-topbar__reserve"
            onClick={() => openBookingDrawer()}
          >
            Reserve
          </button>
        </nav>
      </header>

      {/* Layer 1 Zoom Stage: Solid High-Res Exterior Plate + 10 Calibrated SVG Polygons */}
      <div
        className="tower-stage"
        data-floor-open={isFloorOpen ? 'true' : 'false'}
        style={{
          transformOrigin: `${originX.toFixed(2)}% ${originY.toFixed(2)}%`,
        }}
      >
        <div
          className="tower-stage__camera"
          data-intro-closeup={isCameraCloseup ? 'true' : 'false'}
        >
          <div ref={parallaxRef} className="tower-stage__parallax">
            <div className="tower-stage__scene">
              <img
                className="tower-stage__image"
                src={HERO_PLATE_1600_SRC}
                srcSet={HERO_PLATE_SRCSET}
                sizes={HERO_2K_READY ? '100vw' : undefined}
                alt={config.backgroundImageAlt}
                width={config.viewBoxWidth}
                height={config.viewBoxHeight}
                fetchPriority="high"
                decoding="async"
                draggable={false}
              />

              {/* Awakening Scrim Layers (z-index: 2 — BELOW SVG polygon bloom at z-index: 3) */}
              <div
                className="tower-intro-scrim tower-intro-scrim--darkness"
                data-active={isDarknessScrim ? 'true' : 'false'}
                aria-hidden="true"
              />
              <div
                className="tower-intro-scrim tower-intro-scrim--spotlight"
                data-active={isSpotlightScrim ? 'true' : 'false'}
                aria-hidden="true"
              />

              <svg
                className="tower-stage__svg"
                viewBox={`0 0 ${config.viewBoxWidth} ${config.viewBoxHeight}`}
                preserveAspectRatio="xMidYMid meet"
                role="group"
                aria-label="NIKO Tower interactive floor levels"
                onPointerLeave={() => {
                  setHoveredMasterId(null)
                  setInspectBand(null)
                }}
              >
                <defs>
                  {/* Luminous warm champagne-gold interior bloom strongest at curved seam */}
                  <linearGradient
                    id="interior-bloom-primary"
                    x1="100%"
                    y1="48%"
                    x2="0%"
                    y2="52%"
                  >
                    <stop offset="0%" stopColor="#FFF4DC" stopOpacity="0.46" />
                    <stop offset="38%" stopColor="#EBD09B" stopOpacity="0.32" />
                    <stop offset="76%" stopColor="#C9A96E" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#A8864D" stopOpacity="0.05" />
                  </linearGradient>

                  <linearGradient
                    id="interior-bloom-right"
                    x1="0%"
                    y1="45%"
                    x2="100%"
                    y2="55%"
                  >
                    <stop offset="0%" stopColor="#FFF0CF" stopOpacity="0.38" />
                    <stop offset="44%" stopColor="#E5C78C" stopOpacity="0.24" />
                    <stop offset="82%" stopColor="#C9A96E" stopOpacity="0.11" />
                    <stop offset="100%" stopColor="#A8864D" stopOpacity="0.03" />
                  </linearGradient>

                  <linearGradient
                    id="slab-bloom-stroke"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.22" />
                    <stop offset="46%" stopColor="#FFF4DC" stopOpacity="0.92" />
                    <stop offset="74%" stopColor="#F5E3BC" stopOpacity="0.62" />
                    <stop offset="100%" stopColor="#C9A96E" stopOpacity="0.18" />
                  </linearGradient>

                <filter
                  id="interior-bloom-glow"
                  x="-12%"
                  y="-18%"
                  width="124%"
                  height="136%"
                >
                  <feGaussianBlur stdDeviation="3.2" result="softGlow" />
                  <feMerge>
                    <feMergeNode in="softGlow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <filter
                  id="spotlight-feather"
                  x="-8%"
                  y="-8%"
                  width="116%"
                  height="116%"
                >
                  <feGaussianBlur stdDeviation="4" />
                </filter>

                <mask id="tower-spotlight-mask">
                  <rect
                    x="0"
                    y="0"
                    width={config.viewBoxWidth}
                    height={config.viewBoxHeight}
                    fill="#FFFFFF"
                  />
                  {highlightedBand ? (
                    <g filter="url(#spotlight-feather)">
                      {highlightedBand.polygons.map((poly) => (
                        <polygon
                          key={`mask-${highlightedBand.id}-${poly.role}`}
                          points={poly.points}
                          fill="#000000"
                        />
                      ))}
                    </g>
                  ) : null}
                </mask>
              </defs>

              <rect
                className="tower-spotlight-dim"
                data-active={hasActiveBand ? 'true' : 'false'}
                x="0"
                y="0"
                width={config.viewBoxWidth}
                height={config.viewBoxHeight}
                mask="url(#tower-spotlight-mask)"
              />

              <g
                className="tower-bands"
                data-has-active={hasActiveBand ? 'true' : 'false'}
              >
                {config.bands.map((band, bandIndex) => {
                  const isAvailable = band.status === 'available'
                  const isSelected =
                    isFloorOpen && selectedFloorId === band.masterFloorId
                  const isHovered =
                    !isIntroRunning && hoveredMasterId === band.masterFloorId
                  const isFocused =
                    !isIntroRunning && focusedMasterId === band.masterFloorId
                  const isActive = isSelected || isHovered || isFocused

                  // Scene 03 bottom-up illumination: config.bands is 05..01, so bottom-up index is (totalBands - 1 - bandIndex)
                  const bottomUpIndex = totalBands - 1 - bandIndex
                  const isIntroLit =
                    introPhase === 'illuminate' &&
                    bottomUpIndex < introLitCount
                  const isFirstHintBand =
                    showFirstRunHint &&
                    band.masterFloorId === firstAvailableBand.masterFloorId

                  return (
                    <g
                      key={band.id}
                      className="tower-band"
                      data-floor-id={band.floorId}
                      data-master-id={band.masterFloorId}
                      data-status={band.status}
                      data-active={isActive ? 'true' : 'false'}
                      data-intro-lit={isIntroLit ? 'true' : 'false'}
                      data-first-hint={isFirstHintBand ? 'true' : 'false'}
                      data-selected={isSelected ? 'true' : 'false'}
                      role="button"
                      tabIndex={isAvailable && !isIntroRunning ? 0 : -1}
                      aria-label={band.ariaLabel}
                      aria-pressed={isSelected}
                      aria-disabled={isAvailable ? undefined : 'true'}
                      onPointerEnter={(event) => {
                        if (isIntroRunning || event.pointerType === 'touch') {
                          return
                        }
                        markTowerInteracted()
                        setHoveredMasterId(band.masterFloorId)
                        if (viewState === 'hero') {
                          setInspectBand(band)
                          updateInspectPillPos(event)
                        }
                      }}
                      onPointerMove={(event) => {
                        if (
                          isIntroRunning ||
                          viewState !== 'hero' ||
                          event.pointerType === 'touch'
                        ) {
                          return
                        }
                        updateInspectPillPos(event)
                      }}
                      onPointerLeave={(event) => {
                        if (event.pointerType === 'touch') return
                        setHoveredMasterId((curr) =>
                          curr === band.masterFloorId ? null : curr,
                        )
                        setInspectBand((curr) =>
                          curr?.id === band.id ? null : curr,
                        )
                      }}
                      onFocus={() => {
                        if (!isIntroRunning) {
                          markTowerInteracted()
                          setFocusedMasterId(band.masterFloorId)
                        }
                      }}
                      onBlur={() =>
                        setFocusedMasterId((curr) =>
                          curr === band.masterFloorId ? null : curr,
                        )
                      }
                      onClick={() => handleBandClick(band)}
                      onKeyDown={(event) => handleBandKeyDown(event, band)}
                    >
                      {band.polygons.map((poly) => (
                        <polygon
                          key={`${band.id}-${poly.role}`}
                          className={`tower-band__polygon tower-band__polygon--${poly.role}`}
                          points={poly.points}
                        />
                      ))}

                      <polyline
                        className="tower-band__slab"
                        points={band.topSlabLine}
                        pointerEvents="none"
                      />
                      <polyline
                        className="tower-band__slab"
                        points={band.bottomSlabLine}
                        pointerEvents="none"
                      />

                      <circle
                        ref={(node) => {
                          anchorRefs.current[band.masterFloorId] = node
                        }}
                        cx={band.calloutOrigin.x}
                        cy={band.calloutOrigin.y}
                        r={1}
                        fill="none"
                        pointerEvents="none"
                        aria-hidden="true"
                      />
                    </g>
                  )
                })}
              </g>
            </svg>

            <div className="tower-stage__vignette" aria-hidden="true" />

            {/* Single Minimal Anchor Callout on First Available Floor (01), locked inside parallax scene */}
            <button
              type="button"
              className="tower-anchor-callout"
              data-visible={showFirstRunHint ? 'true' : 'false'}
              style={{
                left: `${((firstAvailableBand.calloutOrigin.x / config.viewBoxWidth) * 100).toFixed(2)}%`,
                top: `${((firstAvailableBand.calloutOrigin.y / config.viewBoxHeight) * 100).toFixed(2)}%`,
              }}
              tabIndex={showFirstRunHint ? 0 : -1}
              aria-hidden={!showFirstRunHint}
              aria-label={`Explore ${firstAvailableBand.code} ${firstAvailableBand.category}`}
              onClick={() => handleBandClick(firstAvailableBand)}
            >
              <span className="tower-anchor-callout__pulse" aria-hidden="true" />
              <span className="tower-anchor-callout__dot" aria-hidden="true" />
              <span className="tower-anchor-callout__line" aria-hidden="true" />
              <span className="tower-anchor-callout__label tower-anchor-callout__label--desktop">
                {firstAvailableBand.code} &middot; Explore Suite
              </span>
              <span className="tower-anchor-callout__label tower-anchor-callout__label--touch">
                {firstAvailableBand.code} &middot; Tap to Explore
              </span>
            </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Hero Anchor (single <h1>) & Fixed Floor Readout in Calm Left Space */}
      <div
        className="hero-editorial"
        data-hidden={isFloorOpen ? 'true' : 'false'}
      >
        <div
          className="hero-editorial__rest"
          data-active={hasActiveBand ? 'false' : 'true'}
        >
          <p className="hero-editorial__eyebrow">The Residences</p>
          <h1 className="hero-editorial__headline">
            NIKO Tower
            <br />
            <em>Vertical Sanctuary</em>
          </h1>
          <p className="hero-editorial__hint">
            <span className="hero-editorial__hint--desktop">
              Hover or click a floor to explore
            </span>
            <span className="hero-editorial__hint--touch">
              Tap a floor above or on the tower to explore
            </span>
          </p>
        </div>

        <div
          className="hero-editorial__readout"
          data-active={hasActiveBand ? 'true' : 'false'}
          role="status"
          aria-live="polite"
        >
          <span className="hero-editorial__numeral">{readoutBand.code}</span>
          <span className="hero-editorial__rule" aria-hidden="true" />
          <span className="hero-editorial__suite">{readoutBand.category}</span>
          <span className="hero-editorial__cue">{readoutBand.identityCue}</span>
        </div>
      </div>

      {/* Interactive Elevation Floor Strip (2-way linked with tower on desktop & mobile, z-index: 18) */}
      <nav
        className="elevation-ruler"
        data-hidden={isFloorOpen ? 'true' : 'false'}
        aria-label="Select a floor level"
        onPointerLeave={() => setHoveredMasterId(null)}
      >
        <span className="elevation-ruler__heading" aria-hidden="true">
          Select a Floor
        </span>
        <div className="elevation-ruler__track">
          <span className="elevation-ruler__rail" aria-hidden="true" />
          <span
            className="elevation-ruler__indicator"
            data-visible={highlightedIndex >= 0 ? 'true' : 'false'}
            style={{
              transform: `translate3d(0, ${Math.max(0, highlightedIndex) * 44 + 11}px, 0)`,
            }}
            aria-hidden="true"
          />

          <div className="elevation-ruler__list">
            {config.bands.map((band) => {
              const isAvailable = band.status === 'available'
              const isActive = highlightedMasterId === band.masterFloorId
              return (
                <button
                  key={`ruler-${band.id}`}
                  type="button"
                  className="elevation-ruler__item"
                  data-status={band.status}
                  data-active={isActive ? 'true' : 'false'}
                  aria-label={band.ariaLabel}
                  aria-pressed={
                    isFloorOpen && selectedFloorId === band.masterFloorId
                  }
                  onPointerEnter={(event) => {
                    if (isIntroRunning || event.pointerType === 'touch') return
                    markTowerInteracted()
                    setHoveredMasterId(band.masterFloorId)
                  }}
                  onFocus={() => {
                    if (!isIntroRunning) {
                      markTowerInteracted()
                      setFocusedMasterId(band.masterFloorId)
                    }
                  }}
                  onBlur={() =>
                    setFocusedMasterId((curr) =>
                      curr === band.masterFloorId ? null : curr,
                    )
                  }
                  onClick={() => {
                    if (isAvailable) {
                      handleBandClick(band)
                    }
                  }}
                >
                  <span className="elevation-ruler__tick" aria-hidden="true" />
                  <span className="elevation-ruler__code">{band.code}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Desktop-only Micro Inspect Cursor Pill (pointer: fine, hover: hover) */}
      <div
        ref={inspectPillRef}
        className="tower-inspect-pill"
        data-visible={Boolean(inspectBand && !isIntroRunning && viewState === 'hero') ? 'true' : 'false'}
        aria-hidden="true"
      >
        {inspectBand ? (
          <>
            <span className="tower-inspect-pill__code">{inspectBand.code}</span>
            <span className="tower-inspect-pill__sep">&middot;</span>
            <span className="tower-inspect-pill__action">
              {inspectBand.status !== 'available'
                ? 'Coming Soon'
                : floorRegistry[inspectBand.masterFloorId]?.overviewOnly
                  ? 'Overview'
                  : 'Inspect'}
            </span>
          </>
        ) : null}
      </div>

      {/* Dynamic SVG Hairline Connector (desktop >1024px only) */}
      <svg
        className="spatial-connector"
        data-visible={Boolean(connector && isFloorOpen) ? 'true' : 'false'}
        aria-hidden="true"
      >
        {connector ? (
          <>
            <polyline
              className="spatial-connector__line"
              points={`${connector.x1},${connector.y1} ${connector.midX},${connector.y1} ${connector.midX},${connector.y2} ${connector.x2},${connector.y2}`}
            />
            <circle
              className="spatial-connector__dot"
              cx={connector.x1}
              cy={connector.y1}
              r={2}
            />
            <circle
              className="spatial-connector__dot"
              cx={connector.x2}
              cy={connector.y2}
              r={2}
            />
          </>
        ) : null}
      </svg>

      {/* Frameless Right Gallery Drawer (Desktop) / Fullscreen Sheet (<=767px) */}
      <FloorFloatingWindow
        floor={activeFloorConfig}
        floorCue={activeBand.identityCue}
        prevFloor={
          prevBand && floorRegistry[prevBand.masterFloorId]
            ? {
                id: prevBand.masterFloorId,
                code: prevBand.code,
                category: prevBand.category,
              }
            : null
        }
        nextFloor={
          nextBand && floorRegistry[nextBand.masterFloorId]
            ? {
                id: nextBand.masterFloorId,
                code: nextBand.code,
                category: nextBand.category,
              }
            : null
        }
        isOpen={isFloorOpen}
        activeZoneId={activeZoneId}
        windowRef={windowRef}
        onSelectZone={selectZone}
        onSelectFloor={(floorId) => selectFloor(floorId)}
        onClose={closeFloor}
        onSelectRoomForBooking={() => openBookingDrawer(activeFloorConfig.id)}
      />

      {/* Frameless Bottom-Gradient Booking Search Bar */}
      <div
        className="booking-bar-veil"
        data-hidden={isFloorOpen ? 'true' : 'false'}
      >
        <form
          className="booking-bar"
          aria-label="Suite availability search"
          onSubmit={(event) => {
            event.preventDefault()
            handleFindSuite()
          }}
        >
          <label className="booking-bar__field">
            <span className="booking-bar__label">Check-In</span>
            <input
              type="date"
              className="booking-bar__input"
              value={checkIn}
              min={todayIso}
              onChange={(event) => setCheckIn(event.target.value)}
              aria-label="Check-in date"
            />
          </label>

          <label className="booking-bar__field">
            <span className="booking-bar__label">Check-Out</span>
            <input
              type="date"
              className="booking-bar__input"
              value={checkOut}
              min={checkIn || todayIso}
              onChange={(event) => setCheckOut(event.target.value)}
              aria-label="Check-out date"
            />
          </label>

          <div className="booking-bar__field">
            <span className="booking-bar__label">Guests</span>
            <div className="booking-bar__guests">
              <button
                type="button"
                className="booking-bar__stepper"
                disabled={guests <= 1}
                onClick={() => setGuests(guests - 1)}
                aria-label="Decrease guests"
              >
                &minus;
              </button>
              <span className="booking-bar__guest-val">
                {guests} {guests === 1 ? 'Guest' : 'Guests'}
              </span>
              <button
                type="button"
                className="booking-bar__stepper"
                disabled={guests >= 4}
                onClick={() => setGuests(guests + 1)}
                aria-label="Increase guests"
              >
                +
              </button>
            </div>
          </div>

          <button type="submit" className="booking-bar__submit">
            Find a Suite
          </button>
        </form>
      </div>

      {/* Standalone Accessible Demo Booking Drawer */}
      <BookingDrawer config={config} floorRegistry={floorRegistry} />
    </section>
  )
}
