import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import type { ActiveZoneId } from '../context/BookingContext'
import type { FloorHotspotZone, MasterFloorOverviewConfig } from '../types/floor'
import './FloorFloatingWindow.css'

export interface FloorFloatingWindowProps {
  readonly floor: MasterFloorOverviewConfig
  readonly isOpen: boolean
  readonly activeZoneId: ActiveZoneId
  readonly windowRef: RefObject<HTMLElement | null>
  readonly onSelectZone: (zoneId: ActiveZoneId) => void
  readonly onClose: () => void
  readonly onSelectRoomForBooking: () => void
}

interface DetailImageLayer {
  readonly zoneId: string
  readonly src: string
  readonly alt: string
}

export function FloorFloatingWindow({
  floor,
  isOpen,
  activeZoneId,
  windowRef,
  onSelectZone,
  onClose,
  onSelectRoomForBooking,
}: FloorFloatingWindowProps) {
  const [lastPinOrigin, setLastPinOrigin] = useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  })
  const [currentDetail, setCurrentDetail] = useState<DetailImageLayer | null>(
    null,
  )
  const [previousDetail, setPreviousDetail] = useState<DetailImageLayer | null>(
    null,
  )
  const [isSwappingZone, setIsSwappingZone] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const swapTimerRef = useRef<number | null>(null)
  const requestIdRef = useRef(0)

  const hasZones = !floor.overviewOnly && floor.zones.length > 0
  const activeZone: FloorHotspotZone | null = hasZones
    ? (floor.zones.find((z) => z.id === activeZoneId) ?? null)
    : null
  const isZoneDetail = Boolean(isOpen && activeZone)

  // Clear stale zone imagery when switching between floors
  useEffect(() => {
    setCurrentDetail(null)
    setPreviousDetail(null)
    setIsSwappingZone(false)
    setIsExpanded(false)
    setLastPinOrigin({ x: 50, y: 50 })
  }, [floor.id])

  // Keep transform-origin locked to the active (or last-selected) zone's pinAnchor
  useEffect(() => {
    if (activeZone) {
      setLastPinOrigin(activeZone.pinAnchor)
    }
  }, [activeZone])

  // Close expanded lightbox if window closes or returns to overview
  useEffect(() => {
    if (!isZoneDetail) {
      setIsExpanded(false)
    }
  }, [isZoneDetail])

  // Preload zone detail images gently once floor window opens
  useEffect(() => {
    if (!isOpen) return
    const timer = window.setTimeout(() => {
      for (const zone of floor.zones) {
        if (zone.detailImageSrc) {
          const img = new Image()
          img.decoding = 'async'
          img.src = zone.detailImageSrc
        }
      }
    }, 180)
    return () => window.clearTimeout(timer)
  }, [isOpen, floor.zones])

  // Decode target zone detail image before crossfading
  useEffect(() => {
    if (!activeZone || !activeZone.detailImageSrc) return
    const targetSrc = activeZone.detailImageSrc
    const targetAlt =
      activeZone.detailImageAlt ??
      `${floor.code} ${floor.title} — ${activeZone.name}`

    if (
      currentDetail &&
      currentDetail.zoneId === activeZone.id &&
      currentDetail.src === targetSrc
    ) {
      return
    }

    const reqId = ++requestIdRef.current
    let cancelled = false
    const loader = new Image()
    loader.decoding = 'async'
    loader.src = targetSrc

    const commit = () => {
      if (cancelled || reqId !== requestIdRef.current) return
      const next: DetailImageLayer = {
        zoneId: activeZone.id,
        src: targetSrc,
        alt: targetAlt,
      }
      setCurrentDetail((prev) => {
        if (prev && prev.src !== next.src) {
          setPreviousDetail(prev)
          setIsSwappingZone(true)
          if (swapTimerRef.current !== null) {
            window.clearTimeout(swapTimerRef.current)
          }
          swapTimerRef.current = window.setTimeout(() => {
            setIsSwappingZone(false)
            setPreviousDetail(null)
            swapTimerRef.current = null
          }, 320)
        }
        return next
      })
    }

    if (typeof loader.decode === 'function') {
      loader.decode().then(commit).catch(commit)
    } else {
      loader.onload = commit
      loader.onerror = commit
    }

    return () => {
      cancelled = true
    }
  }, [activeZone, floor.code, floor.title, currentDetail])

  useEffect(() => {
    return () => {
      if (swapTimerRef.current !== null) {
        window.clearTimeout(swapTimerRef.current)
      }
    }
  }, [])

  // Keyboard Escape hierarchy: Expanded -> Zone Detail -> Overview -> Hero
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      if (isExpanded) {
        setIsExpanded(false)
      } else if (isZoneDetail) {
        onSelectZone(null)
      } else {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, isExpanded, isZoneDetail, onSelectZone, onClose])

  return (
    <>
      <aside
        ref={windowRef}
        className="floor-window"
        data-open={isOpen ? 'true' : 'false'}
        data-mode={isZoneDetail ? 'zone_detail' : 'floor_open'}
        aria-label={`${floor.code} ${floor.category} spatial suite explorer`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <header className="floor-window__header">
          <div className="floor-window__heading">
            <h2 className="floor-window__title">
              Residence {floor.code} &middot; {floor.category}
            </h2>
            <span className="floor-window__subtitle">
              {floor.designDirection}
            </span>
          </div>

          <button
            type="button"
            className="floor-window__close"
            onClick={onClose}
            aria-label="Close residence gallery"
          >
            &times;
          </button>
        </header>

        <div className="floor-window__body">
          <div className="floor-window__viewport">
            <div className="floor-window__stage">
              {/* Layer 2 Zoom Base: Isometric Overview + 3 Hairline Pins */}
              <div
                className="floor-window__overview-layer"
                data-zoomed={isZoneDetail ? 'true' : 'false'}
                style={{
                  transformOrigin: `${lastPinOrigin.x}% ${lastPinOrigin.y}%`,
                }}
              >
                <img
                  className="floor-window__overview-img"
                  src={floor.overviewImageSrc}
                  alt={floor.overviewImageAlt}
                  width={floor.viewBoxWidth}
                  height={floor.viewBoxHeight}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />

                {hasZones ? (
                  <div
                    className="floor-pin-layer"
                    role="group"
                    aria-label="Suite interior hotspots"
                  >
                    {floor.zones.map((zone) => (
                      <button
                        key={zone.id}
                        type="button"
                        className={`floor-pin floor-pin--${zone.pinLabelDirection}`}
                        style={{
                          left: `${zone.pinAnchor.x}%`,
                          top: `${zone.pinAnchor.y}%`,
                        }}
                        aria-label={zone.ariaLabel}
                        onClick={() => onSelectZone(zone.id as ActiveZoneId)}
                      >
                        <span className="floor-pin__ring" aria-hidden="true" />
                        <span className="floor-pin__dot" aria-hidden="true" />
                        <span
                          className="floor-pin__callout"
                          aria-hidden="true"
                        >
                          <span className="floor-pin__leader" />
                          <span className="floor-pin__label">{zone.name}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Layer 2 Zoom Target: Crossfaded Room Detail Photograph */}
              <div
                className="floor-window__detail-layer"
                data-visible={isZoneDetail ? 'true' : 'false'}
                aria-hidden={!isZoneDetail}
                inert={!isZoneDetail}
              >
                {previousDetail ? (
                  <img
                    key={`prev-${previousDetail.zoneId}`}
                    className="floor-window__detail-img floor-window__detail-img--prev"
                    src={previousDetail.src}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                ) : null}

                {currentDetail ? (
                  <img
                    key={`curr-${currentDetail.zoneId}`}
                    className={`floor-window__detail-img floor-window__detail-img--curr${
                      isSwappingZone ? ' floor-window__detail-img--fade' : ''
                    }`}
                    src={currentDetail.src}
                    alt={currentDetail.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                ) : null}

                <button
                  type="button"
                  className="floor-window__expand-btn"
                  onClick={() => setIsExpanded(true)}
                  aria-label={`Expand ${activeZone?.name ?? 'room'} photograph`}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M7.5 1.5H10.5V4.5M4.5 10.5H1.5V7.5M10.5 1.5L6.8 5.2M1.5 10.5L5.2 6.8"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Full View</span>
                </button>

                {activeZone ? (
                  <div className="floor-window__caption">
                    <span className="floor-window__caption-meta">
                      {activeZone.name} &middot; {activeZone.placement}
                    </span>
                    <p className="floor-window__caption-text">
                      {activeZone.scope}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <footer className="floor-window__footer">
          <nav
            className="floor-window__tabs"
            aria-label="Suite spatial views"
          >
            <button
              type="button"
              className="floor-window__tab"
              data-active={!isZoneDetail ? 'true' : 'false'}
              aria-pressed={!isZoneDetail}
              onClick={() => onSelectZone(null)}
            >
              Overview
            </button>
            {hasZones ? (
              floor.zones.map((zone) => {
                const isActive = activeZoneId === zone.id
                return (
                  <button
                    key={zone.id}
                    type="button"
                    className="floor-window__tab"
                    data-active={isActive ? 'true' : 'false'}
                    aria-pressed={isActive}
                    onClick={() => onSelectZone(zone.id as ActiveZoneId)}
                  >
                    {zone.name}
                  </button>
                )
              })
            ) : (
              <span className="floor-window__overview-note">
                Interior zone views coming soon
              </span>
            )}
          </nav>

          <button
            type="button"
            className="floor-window__select-cta"
            onClick={onSelectRoomForBooking}
          >
            Reserve This Suite &rarr;
          </button>
        </footer>
      </aside>

      {/* Fullscreen Expanded View (Esc to close) */}
      {isExpanded && currentDetail ? (
        <div
          className="floor-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeZone?.name ?? 'Suite'} expanded photograph`}
          onClick={() => setIsExpanded(false)}
        >
          <div
            className="floor-lightbox__frame"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              className="floor-lightbox__img"
              src={currentDetail.src}
              alt={currentDetail.alt}
            />
            <button
              type="button"
              className="floor-lightbox__close"
              onClick={() => setIsExpanded(false)}
              aria-label="Close expanded photograph"
            >
              Close &times;
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
