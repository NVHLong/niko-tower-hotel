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
  const anchorRefs = useRef<Record<string, SVGCircleElement | null>>({})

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

  const originX = (activeBand.anchor.x / config.viewBoxWidth) * 100
  const originY = (activeBand.anchor.y / config.viewBoxHeight) * 100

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
    const y2 = Math.min(
      Math.max(y1, winRect.top + 64),
      winRect.bottom - 64,
    )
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

      {/* Layer 1 Zoom Stage: Exterior WebP + 10 Calibrated SVG Polygons */}
      <div
        className="tower-stage"
        data-floor-open={isFloorOpen ? 'true' : 'false'}
        style={{
          transformOrigin: `${originX.toFixed(2)}% ${originY.toFixed(2)}%`,
        }}
      >
        <div className="tower-stage__scene">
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
                const isDimmed = hasActiveBand && !isActive

                return (
                  <g
                    key={band.id}
                    className="tower-band"
                    data-floor-id={band.floorId}
                    data-master-id={band.masterFloorId}
                    data-status={band.status}
                    data-active={isActive ? 'true' : 'false'}
                    data-selected={isSelected ? 'true' : 'false'}
                    data-dimmed={isDimmed ? 'true' : 'false'}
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
