import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { useBooking } from '../context/BookingContext'
import type {
  BuildingExplorerConfig,
  BuildingFloorBand,
} from '../types/building'
import type { MasterFloorOverviewConfig } from '../types/floor'
import { FloorFloatingWindow } from './FloorFloatingWindow'
import { NikoLogo } from './NikoLogo'
import './SpatialHeroExplorer.css'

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

interface TooltipState {
  readonly band: BuildingFloorBand
  readonly x: number
  readonly y: number
}

// ADJUST AMBIENT ANCHOR IF NEEDED (percentage coordinates in 1600x900 exterior scene)
const PERGOLA_GLOW_ANCHOR = { left: '52.5%', top: '14.5%' } as const
const LOBBY_GLOW_ANCHOR = { left: '52.8%', top: '79.5%' } as const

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
    closeBookingDrawer,
  } = useBooking()

  const [hoveredMasterId, setHoveredMasterId] = useState<string | null>(null)
  const [focusedMasterId, setFocusedMasterId] = useState<string | null>(null)
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)
  const [connector, setConnector] = useState<ConnectorCoords | null>(null)
  const [reservationSent, setReservationSent] = useState(false)

  const windowRef = useRef<HTMLElement | null>(null)
  const tiltRef = useRef<HTMLDivElement | null>(null)
  const anchorRefs = useRef<Record<string, SVGCircleElement | null>>({})

  // Perspective Depth Tilt rAF lerp state (zero React re-renders per mouse move)
  const tiltTargetRef = useRef({ tiltX: 0, tiltY: 0, panX: 0, panY: 0 })
  const tiltCurrentRef = useRef({ tiltX: 0, tiltY: 0, panX: 0, panY: 0 })
  const tiltRafRef = useRef<number | null>(null)

  const isFloorOpen =
    viewState === 'floor_open' || viewState === 'zone_detail'
  const isBookingOpen = viewState === 'booking_drawer'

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

  const originX = (activeBand.anchor.x / config.viewBoxWidth) * 100
  const originY = (activeBand.anchor.y / config.viewBoxHeight) * 100

  const startTiltLoop = useCallback(() => {
    if (tiltRafRef.current !== null) return

    const step = () => {
      const node = tiltRef.current
      if (!node) {
        tiltRafRef.current = null
        return
      }

      const curr = tiltCurrentRef.current
      const target = tiltTargetRef.current
      const ease = 0.09

      curr.tiltX += (target.tiltX - curr.tiltX) * ease
      curr.tiltY += (target.tiltY - curr.tiltY) * ease
      curr.panX += (target.panX - curr.panX) * ease
      curr.panY += (target.panY - curr.panY) * ease

      node.style.setProperty('--tilt-x', `${curr.tiltX.toFixed(3)}deg`)
      node.style.setProperty('--tilt-y', `${curr.tiltY.toFixed(3)}deg`)
      node.style.setProperty('--pan-x', `${curr.panX.toFixed(2)}px`)
      node.style.setProperty('--pan-y', `${curr.panY.toFixed(2)}px`)

      const settled =
        Math.abs(target.tiltX - curr.tiltX) < 0.002 &&
        Math.abs(target.tiltY - curr.tiltY) < 0.002 &&
        Math.abs(target.panX - curr.panX) < 0.02 &&
        Math.abs(target.panY - curr.panY) < 0.02

      if (settled) {
        curr.tiltX = target.tiltX
        curr.tiltY = target.tiltY
        curr.panX = target.panX
        curr.panY = target.panY
        node.style.setProperty('--tilt-x', `${curr.tiltX.toFixed(3)}deg`)
        node.style.setProperty('--tilt-y', `${curr.tiltY.toFixed(3)}deg`)
        node.style.setProperty('--pan-x', `${curr.panX.toFixed(2)}px`)
        node.style.setProperty('--pan-y', `${curr.panY.toFixed(2)}px`)
        tiltRafRef.current = null
        return
      }

      tiltRafRef.current = window.requestAnimationFrame(step)
    }

    tiltRafRef.current = window.requestAnimationFrame(step)
  }, [])

  // Smoothly return tilt to neutral 0deg whenever entering floor_open / zone_detail / booking_drawer
  useEffect(() => {
    if (viewState !== 'hero') {
      tiltTargetRef.current = { tiltX: 0, tiltY: 0, panX: 0, panY: 0 }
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

    tiltTargetRef.current = {
      tiltX: -normY * 1.15,
      tiltY: normX * 1.15,
      panX: -normX * 7,
      panY: -normY * 5,
    }
    startTiltLoop()
  }

  const handleHeroPointerLeave = () => {
    tiltTargetRef.current = { tiltX: 0, tiltY: 0, panX: 0, panY: 0 }
    startTiltLoop()
  }

  // Measure SVG hairline connector between active floor band right edge and floating window left edge (>1024px)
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
    const midX = x1 + (x2 - x1) * 0.45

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
      if (now - start < 720) {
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

  // Close Booking Drawer on Escape
  useEffect(() => {
    if (!isBookingOpen) return
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeBookingDrawer()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isBookingOpen, closeBookingDrawer])

  const handleBandPointerMove = (
    event: PointerEvent<SVGGElement>,
    band: BuildingFloorBand,
  ) => {
    if (event.pointerType === 'touch' || isFloorOpen) return
    const maxX = typeof window !== 'undefined' ? window.innerWidth - 280 : 1000
    const maxY = typeof window !== 'undefined' ? window.innerHeight - 80 : 800
    setTooltip({
      band,
      x: Math.min(event.clientX + 18, maxX),
      y: Math.min(Math.max(event.clientY - 18, 76), maxY),
    })
  }

  const handleBandClick = (band: BuildingFloorBand) => {
    if (band.status !== 'available') return
    if (!floorRegistry[band.masterFloorId]) return
    setTooltip(null)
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
            onClick={() => {
              setReservationSent(false)
              openBookingDrawer()
            }}
          >
            Reserve
          </button>
        </nav>
      </header>

      {/* Layer 1 Zoom Stage: Exterior WebP + Ambient Atmosphere + 10 Calibrated SVG Polygons */}
      <div
        className="tower-stage"
        data-floor-open={isFloorOpen ? 'true' : 'false'}
        style={{
          transformOrigin: `${originX.toFixed(2)}% ${originY.toFixed(2)}%`,
        }}
      >
        <div ref={tiltRef} className="tower-stage__tilt">
          <div className="tower-stage__scene">
            {/*
              FUTURE 2.5D PARALLAX HOOK:
              Replace this single <img> with a 2-layer stack (`exterior-city-bg.webp` + `exterior-tower-cutout.webp`)
              inside `.tower-stage__media-layers` for split-depth parallax without altering the 10 SVG polygons below.
            */}
            <div className="tower-stage__media-layers">
              {config.backgroundImageSrc ? (
                <img
                  className="tower-stage__image"
                  src={config.backgroundImageSrc}
                  alt={config.backgroundImageAlt}
                  width={config.viewBoxWidth}
                  height={config.viewBoxHeight}
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                />
              ) : null}
            </div>

            {/* Ambient Architectural Atmosphere: slow mist + pergola & lobby light breathing */}
            <div className="tower-atmosphere" aria-hidden="true">
              <span className="tower-atmosphere__mist tower-atmosphere__mist--upper" />
              <span className="tower-atmosphere__mist tower-atmosphere__mist--mid" />
              <span
                className="tower-atmosphere__glow tower-atmosphere__glow--pergola"
                style={PERGOLA_GLOW_ANCHOR}
              />
              <span
                className="tower-atmosphere__glow tower-atmosphere__glow--lobby"
                style={LOBBY_GLOW_ANCHOR}
              />
            </div>

            <div className="tower-stage__vignette" aria-hidden="true" />

            <svg
              className="tower-stage__svg"
              viewBox={`0 0 ${config.viewBoxWidth} ${config.viewBoxHeight}`}
              preserveAspectRatio="xMidYMid meet"
              role="group"
              aria-label="NIKO Tower interactive floor levels"
              onPointerLeave={() => {
                setHoveredMasterId(null)
                setTooltip(null)
              }}
            >
              <defs>
                {/* Warm interior architectural light bloom strongest at the curved corner seam (x=859) */}
                <linearGradient
                  id="interior-bloom-primary"
                  x1="100%"
                  y1="48%"
                  x2="0%"
                  y2="52%"
                >
                  <stop offset="0%" stopColor="#FFF0D1" stopOpacity="0.62" />
                  <stop offset="36%" stopColor="#E5CEA1" stopOpacity="0.42" />
                  <stop offset="72%" stopColor="#C9A96E" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#9B743B" stopOpacity="0.06" />
                </linearGradient>

                <linearGradient
                  id="interior-bloom-right"
                  x1="0%"
                  y1="45%"
                  x2="100%"
                  y2="55%"
                >
                  <stop offset="0%" stopColor="#F5DFB5" stopOpacity="0.54" />
                  <stop offset="42%" stopColor="#C9A96E" stopOpacity="0.28" />
                  <stop offset="80%" stopColor="#9B743B" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#9B743B" stopOpacity="0.03" />
                </linearGradient>

                <linearGradient
                  id="slab-bloom-stroke"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#9B743B" stopOpacity="0.25" />
                  <stop offset="44%" stopColor="#FFF0D1" stopOpacity="0.95" />
                  <stop offset="72%" stopColor="#C9A96E" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#9B743B" stopOpacity="0.18" />
                </linearGradient>

                <filter
                  id="interior-bloom-glow"
                  x="-12%"
                  y="-18%"
                  width="124%"
                  height="136%"
                >
                  <feGaussianBlur stdDeviation="4" result="softGlow" />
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
                  <feGaussianBlur stdDeviation="3.5" />
                </filter>

                {/* Spotlight mask: softly dims everything outside the hovered/selected floor band */}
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

              {/* Soft nocturnal spotlight dim overlay outside the illuminated floor band */}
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
                        handleBandPointerMove(event, band)
                      }}
                      onPointerMove={(event) =>
                        handleBandPointerMove(event, band)
                      }
                      onPointerLeave={(event) => {
                        if (event.pointerType === 'touch') return
                        setHoveredMasterId((curr) =>
                          curr === band.masterFloorId ? null : curr,
                        )
                        setTooltip((curr) =>
                          curr?.band.id === band.id ? null : curr,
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

                      {/* Invisible measurement anchor at right facade edge for dynamic hairline connector */}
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
      </div>

      {/* Vertical Architectural Elevation Ruler (Desktop >1024px, z-index: 18) */}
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
            transform: `translate3d(0, ${Math.max(0, highlightedIndex) * 46 + 8}px, 0)`,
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
                <span className="elevation-ruler__cat">{band.category}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Minimalist Cursor Tooltip (State: hero) */}
      {tooltip && !isFloorOpen ? (
        <div
          className="tower-tooltip"
          style={{
            transform: `translate3d(${tooltip.x}px, ${tooltip.y}px, 0)`,
          }}
          role="status"
          aria-live="polite"
        >
          <span className="tower-tooltip__code">
            {tooltip.band.code} &middot; {tooltip.band.category.toUpperCase()}
          </span>
          <span className="tower-tooltip__sep" aria-hidden="true">
            &mdash;
          </span>
          <span className="tower-tooltip__cue">
            {tooltip.band.identityCue}
          </span>
        </div>
      ) : null}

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
              r={2.5}
            />
            <circle
              className="spatial-connector__dot"
              cx={connector.x2}
              cy={connector.y2}
              r={2.5}
            />
          </>
        ) : null}
      </svg>

      {/* Right Floating Window (Desktop) / Bottom Sheet (<=1024px) */}
      <FloorFloatingWindow
        floor={activeFloorConfig}
        isOpen={isFloorOpen}
        activeZoneId={activeZoneId}
        windowRef={windowRef}
        onSelectZone={selectZone}
        onClose={closeFloor}
        onSelectRoomForBooking={() => {
          setReservationSent(false)
          openBookingDrawer(activeFloorConfig.id)
        }}
      />

      {/* Slim Frosted-Glass Bottom Booking Search Bar */}
      <form
        className="booking-bar"
        data-hidden={isFloorOpen ? 'true' : 'false'}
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
            min={checkIn || undefined}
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
              disabled={guests >= 6}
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

      {/* Booking Drawer (State: booking_drawer) */}
      <div
        className="booking-drawer-backdrop"
        data-open={isBookingOpen ? 'true' : 'false'}
        onClick={closeBookingDrawer}
        aria-hidden={!isBookingOpen}
      />
      <aside
        className="booking-drawer"
        data-open={isBookingOpen ? 'true' : 'false'}
        role="dialog"
        aria-modal="true"
        aria-label="Suite reservation inquiry"
        aria-hidden={!isBookingOpen}
        inert={!isBookingOpen}
      >
        <header className="booking-drawer__header">
          <h2 className="booking-drawer__title">Private Reservation</h2>
          <button
            type="button"
            className="booking-drawer__close"
            onClick={closeBookingDrawer}
            aria-label="Close reservation drawer"
          >
            &times;
          </button>
        </header>

        <div className="booking-drawer__suite">
          <span className="booking-drawer__suite-label">Selected Residence</span>
          <span className="booking-drawer__suite-name">
            {selectedFloorId
              ? `${activeFloorConfig.code} · ${activeFloorConfig.category} — ${activeFloorConfig.designDirection}`
              : '01 · Superior — Warm Minimalism'}
          </span>
        </div>

        <form
          className="booking-drawer__form"
          onSubmit={(event) => {
            event.preventDefault()
            setReservationSent(true)
          }}
        >
          <label className="booking-drawer__row">
            <span className="booking-drawer__field-label">Check-In</span>
            <input
              type="date"
              className="booking-drawer__input"
              value={checkIn}
              onChange={(event) => setCheckIn(event.target.value)}
            />
          </label>

          <label className="booking-drawer__row">
            <span className="booking-drawer__field-label">Check-Out</span>
            <input
              type="date"
              className="booking-drawer__input"
              value={checkOut}
              min={checkIn || undefined}
              onChange={(event) => setCheckOut(event.target.value)}
            />
          </label>

          <div className="booking-drawer__row">
            <span className="booking-drawer__field-label">Guests</span>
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
                disabled={guests >= 6}
                onClick={() => setGuests(guests + 1)}
                aria-label="Increase guests"
              >
                +
              </button>
            </div>
          </div>

          <p className="booking-drawer__note">
            {reservationSent
              ? 'Your stay preferences have been noted. Our concierge team will confirm availability directly.'
              : 'Select your preferred dates and guests to prepare a private suite inquiry with NIKO Tower.'}
          </p>

          <button type="submit" className="booking-drawer__confirm">
            {reservationSent ? 'Inquiry Prepared' : 'Prepare Inquiry'}
          </button>
        </form>
      </aside>
    </section>
  )
}
