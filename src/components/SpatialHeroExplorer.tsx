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
import './SpatialHeroExplorer.css'

const CITY_BG_SRC = assetUrl('media/exterior-city-bg.webp')
const TOWER_CUTOUT_SRC = assetUrl('media/exterior-tower-cutout.webp')

export interface SpatialHeroExplorerProps {
  readonly config: BuildingExplorerConfig
  readonly floorRegistry: Readonly<Record<string, MasterFloorOverviewConfig>>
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
  const [connector, setConnector] = useState<ConnectorCoords | null>(null)

  const todayIso = getLocalTodayIso()
  const windowRef = useRef<HTMLElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const anchorRefs = useRef<Record<string, SVGCircleElement | null>>({})

  // 2.5D Sandwich Parallax rAF lerp (fg pan ±9px + tilt ±0.5deg, bg counter-pan ±4.5px)
  const parallaxTargetRef = useRef({
    tiltX: 0,
    tiltY: 0,
    fgX: 0,
    fgY: 0,
    bgX: 0,
    bgY: 0,
  })
  const parallaxCurrRef = useRef({
    tiltX: 0,
    tiltY: 0,
    fgX: 0,
    fgY: 0,
    bgX: 0,
    bgY: 0,
  })
  const tiltRafRef = useRef<number | null>(null)

  const isFloorOpen =
    viewState === 'floor_open' || viewState === 'zone_detail'

  const activeFloorConfig: MasterFloorOverviewConfig =
    (selectedFloorId && floorRegistry[selectedFloorId]) ||
    floorRegistry['master-01']

  const activeBand =
    config.bands.find((b) => b.masterFloorId === selectedFloorId) ??
    config.bands.find((b) => b.status === 'available') ??
    config.bands[0]

  const highlightedMasterId =
    hoveredMasterId ?? focusedMasterId ?? (isFloorOpen ? selectedFloorId : null)
  const hasActiveBand = highlightedMasterId !== null

  const highlightedBand =
    config.bands.find((b) => b.masterFloorId === highlightedMasterId) ?? null
  const highlightedIndex = highlightedBand
    ? config.bands.findIndex((b) => b.id === highlightedBand.id)
    : -1

  // Track last hovered/focused band so readout crossfade stays graceful
  const lastReadoutBandRef = useRef<BuildingFloorBand>(activeBand)
  if (highlightedBand) {
    lastReadoutBandRef.current = highlightedBand
  }
  const readoutBand = highlightedBand ?? lastReadoutBandRef.current

  const originX = (activeBand.anchor.x / config.viewBoxWidth) * 100
  const originY = (activeBand.anchor.y / config.viewBoxHeight) * 100

  const startTiltLoop = useCallback(() => {
    if (tiltRafRef.current !== null) return

    const step = () => {
      const node = stageRef.current
      if (!node) {
        tiltRafRef.current = null
        return
      }

      const curr = parallaxCurrRef.current
      const target = parallaxTargetRef.current
      const ease = 0.07

      curr.tiltX += (target.tiltX - curr.tiltX) * ease
      curr.tiltY += (target.tiltY - curr.tiltY) * ease
      curr.fgX += (target.fgX - curr.fgX) * ease
      curr.fgY += (target.fgY - curr.fgY) * ease
      curr.bgX += (target.bgX - curr.bgX) * ease
      curr.bgY += (target.bgY - curr.bgY) * ease

      node.style.setProperty('--tilt-x', `${curr.tiltX.toFixed(3)}deg`)
      node.style.setProperty('--tilt-y', `${curr.tiltY.toFixed(3)}deg`)
      node.style.setProperty('--fg-pan-x', `${curr.fgX.toFixed(2)}px`)
      node.style.setProperty('--fg-pan-y', `${curr.fgY.toFixed(2)}px`)
      node.style.setProperty('--bg-pan-x', `${curr.bgX.toFixed(2)}px`)
      node.style.setProperty('--bg-pan-y', `${curr.bgY.toFixed(2)}px`)

      const settled =
        Math.abs(target.tiltX - curr.tiltX) < 0.001 &&
        Math.abs(target.tiltY - curr.tiltY) < 0.001 &&
        Math.abs(target.fgX - curr.fgX) < 0.02 &&
        Math.abs(target.fgY - curr.fgY) < 0.02 &&
        Math.abs(target.bgX - curr.bgX) < 0.02 &&
        Math.abs(target.bgY - curr.bgY) < 0.02

      if (settled) {
        curr.tiltX = target.tiltX
        curr.tiltY = target.tiltY
        curr.fgX = target.fgX
        curr.fgY = target.fgY
        curr.bgX = target.bgX
        curr.bgY = target.bgY
        node.style.setProperty('--tilt-x', `${curr.tiltX.toFixed(3)}deg`)
        node.style.setProperty('--tilt-y', `${curr.tiltY.toFixed(3)}deg`)
        node.style.setProperty('--fg-pan-x', `${curr.fgX.toFixed(2)}px`)
        node.style.setProperty('--fg-pan-y', `${curr.fgY.toFixed(2)}px`)
        node.style.setProperty('--bg-pan-x', `${curr.bgX.toFixed(2)}px`)
        node.style.setProperty('--bg-pan-y', `${curr.bgY.toFixed(2)}px`)
        tiltRafRef.current = null
        return
      }

      tiltRafRef.current = window.requestAnimationFrame(step)
    }

    tiltRafRef.current = window.requestAnimationFrame(step)
  }, [])

  // Smoothly return tilt & parallax to neutral 0 when leaving hero
  useEffect(() => {
    if (viewState !== 'hero') {
      parallaxTargetRef.current = {
        tiltX: 0,
        tiltY: 0,
        fgX: 0,
        fgY: 0,
        bgX: 0,
        bgY: 0,
      }
      startTiltLoop()
    }
  }, [viewState, startTiltLoop])

  useEffect(() => {
    return () => {
      if (tiltRafRef.current !== null) {
        window.cancelAnimationFrame(tiltRafRef.current)
      }
    }
  }, [])

  const handleHeroPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (viewState !== 'hero' || event.pointerType === 'touch') return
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

    parallaxTargetRef.current = {
      tiltX: -normY * 0.5,
      tiltY: normX * 0.5,
      fgX: normX * 9,
      fgY: normY * 5.5,
      bgX: -normX * 4.5,
      bgY: -normY * 3,
    }
    startTiltLoop()
  }

  const handleHeroPointerLeave = () => {
    parallaxTargetRef.current = {
      tiltX: 0,
      tiltY: 0,
      fgX: 0,
      fgY: 0,
      bgX: 0,
      bgY: 0,
    }
    startTiltLoop()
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
    if (band.status !== 'available') return
    if (!floorRegistry[band.masterFloorId]) return
    setHoveredMasterId(null)
    selectFloor(band.masterFloorId)
  }

  const handleBandKeyDown = (
    event: KeyboardEvent<SVGGElement>,
    band: BuildingFloorBand,
  ) => {
    if (band.status !== 'available') return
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
      className="spatial-hero"
      data-view-state={viewState}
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

      {/* Layer 1 Zoom Stage: 2.5D 3-Layer Sandwich (City BG -> Mist -> Tower Cutout + 10 SVG Polygons) */}
      <div
        ref={stageRef}
        className="tower-stage"
        data-floor-open={isFloorOpen ? 'true' : 'false'}
        style={{
          transformOrigin: `${originX.toFixed(2)}% ${originY.toFixed(2)}%`,
        }}
      >
        <div className="tower-stage__scene">
          {/* Layer 1 (Far): City & Night Sky Plate (counter-parallax + DoF bokeh on floor_open) */}
          <div className="tower-stage__media-layers">
            <div
              className="tower-stage__bg-layer"
              data-depth-blur={isFloorOpen ? 'true' : 'false'}
            >
              <img
                className="tower-stage__image"
                src={CITY_BG_SRC}
                alt=""
                aria-hidden="true"
                width={config.viewBoxWidth}
                height={config.viewBoxHeight}
                fetchPriority="high"
                decoding="async"
                draggable={false}
              />
            </div>

            {/* Layer 2 (Middle): Subtle Atmospheric Mist & Horizon Separation Veil */}
            <div className="tower-atmosphere" aria-hidden="true">
              <span className="tower-atmosphere__mist tower-atmosphere__mist--upper" />
              <span className="tower-atmosphere__mist tower-atmosphere__mist--mid" />
              <span className="tower-atmosphere__horizon-glow" />
            </div>

            {/* Layer 3 (Foreground): Tower Cutout + 10 Calibrated SVG Polygons locked in .tower-stage__tilt */}
            <div className="tower-stage__tilt">
              <img
                className="tower-stage__image tower-stage__image--cutout"
                src={TOWER_CUTOUT_SRC}
                alt={config.backgroundImageAlt}
                width={config.viewBoxWidth}
                height={config.viewBoxHeight}
                fetchPriority="high"
                decoding="async"
                draggable={false}
              />

              <svg
                className="tower-stage__svg"
                viewBox={`0 0 ${config.viewBoxWidth} ${config.viewBoxHeight}`}
                preserveAspectRatio="xMidYMid meet"
                role="group"
                aria-label="NIKO Tower interactive floor levels"
                onPointerLeave={() => setHoveredMasterId(null)}
              >
              <defs>
                {/* Restrained warm tungsten architectural light bloom */}
                <linearGradient
                  id="interior-bloom-primary"
                  x1="100%"
                  y1="48%"
                  x2="0%"
                  y2="52%"
                >
                  <stop offset="0%" stopColor="#F3E2C6" stopOpacity="0.38" />
                  <stop offset="38%" stopColor="#D6B98A" stopOpacity="0.24" />
                  <stop offset="76%" stopColor="#A98552" stopOpacity="0.11" />
                  <stop offset="100%" stopColor="#8C6A3E" stopOpacity="0.03" />
                </linearGradient>

                <linearGradient
                  id="interior-bloom-right"
                  x1="0%"
                  y1="45%"
                  x2="100%"
                  y2="55%"
                >
                  <stop offset="0%" stopColor="#EAD5B2" stopOpacity="0.32" />
                  <stop offset="44%" stopColor="#BFA06F" stopOpacity="0.17" />
                  <stop offset="82%" stopColor="#8C6A3E" stopOpacity="0.07" />
                  <stop offset="100%" stopColor="#8C6A3E" stopOpacity="0.02" />
                </linearGradient>

                <linearGradient
                  id="slab-bloom-stroke"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#8C6A3E" stopOpacity="0.14" />
                  <stop offset="46%" stopColor="#F3E2C6" stopOpacity="0.68" />
                  <stop offset="74%" stopColor="#C9A96E" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#8C6A3E" stopOpacity="0.1" />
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
                {config.bands.map((band) => {
                  const isAvailable = band.status === 'available'
                  const isSelected =
                    isFloorOpen && selectedFloorId === band.masterFloorId
                  const isHovered = hoveredMasterId === band.masterFloorId
                  const isFocused = focusedMasterId === band.masterFloorId
                  const isActive = isSelected || isHovered || isFocused

                  return (
                    <g
                      key={band.id}
                      className="tower-band"
                      data-floor-id={band.floorId}
                      data-master-id={band.masterFloorId}
                      data-status={band.status}
                      data-active={isActive ? 'true' : 'false'}
                      data-selected={isSelected ? 'true' : 'false'}
                      role="button"
                      tabIndex={isAvailable ? 0 : -1}
                      aria-label={band.ariaLabel}
                      aria-pressed={isSelected}
                      aria-disabled={isAvailable ? undefined : 'true'}
                      onPointerEnter={(event) => {
                        if (event.pointerType === 'touch') return
                        setHoveredMasterId(band.masterFloorId)
                      }}
                      onPointerLeave={(event) => {
                        if (event.pointerType === 'touch') return
                        setHoveredMasterId((curr) =>
                          curr === band.masterFloorId ? null : curr,
                        )
                      }}
                      onFocus={() => setFocusedMasterId(band.masterFloorId)}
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
            </div>
          </div>

          <div className="tower-stage__vignette" aria-hidden="true" />
        </div>
        <div className="tower-stage__base-fade" aria-hidden="true" />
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
            Select an elevation to enter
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
          <span className="hero-editorial__suite">
            {readoutBand.category}
          </span>
          <span className="hero-editorial__cue">{readoutBand.identityCue}</span>
        </div>
      </div>

      {/* Whisper-thin Vertical Elevation Ruler (Desktop >1024px, z-index: 18) */}
      <nav
        className="elevation-ruler"
        aria-label="Tower elevation levels"
        onPointerLeave={() => setHoveredMasterId(null)}
      >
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
                  if (event.pointerType === 'touch') return
                  setHoveredMasterId(band.masterFloorId)
                }}
                onFocus={() => setFocusedMasterId(band.masterFloorId)}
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
      </nav>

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

      {/* Frameless Right Gallery Drawer (Desktop) / Bottom Sheet (<=1024px) */}
      <FloorFloatingWindow
        floor={activeFloorConfig}
        isOpen={isFloorOpen}
        activeZoneId={activeZoneId}
        windowRef={windowRef}
        onSelectZone={selectZone}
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
