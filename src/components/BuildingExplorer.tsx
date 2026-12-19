import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import type {
  BuildingExplorerConfig,
  BuildingFloorBand,
} from '../types/building'
import './BuildingExplorer.css'

export interface BuildingExplorerProps {
  readonly config: BuildingExplorerConfig
  readonly selectedMasterId: string | null
  readonly isTransitioningOut: boolean
  readonly focusRestoreTick: number
  readonly onSelectMasterFloor: (band: BuildingFloorBand) => void
}

function getBandState(
  band: BuildingFloorBand,
  isSelected: boolean,
  isHovered: boolean,
  isFocused: boolean,
): 'disabled' | 'selected' | 'hovered' | 'focused' | 'default' {
  if (band.status !== 'available') return 'disabled'
  if (isSelected) return 'selected'
  if (isHovered) return 'hovered'
  if (isFocused) return 'focused'
  return 'default'
}

export function BuildingExplorer({
  config,
  selectedMasterId,
  isTransitioningOut,
  focusRestoreTick,
  onSelectMasterFloor,
}: BuildingExplorerProps) {
  const [hoveredMasterId, setHoveredMasterId] = useState<string | null>(null)
  const [focusedMasterId, setFocusedMasterId] = useState<string | null>(null)
  const [parallax, setParallax] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  })
  const bandGroupRefs = useRef<Record<string, SVGGElement | null>>({})

  const activeBand =
    config.bands.find((band) => band.masterFloorId === selectedMasterId) ??
    config.bands.find((band) => band.status === 'available') ??
    null

  const activeFocusMasterId =
    hoveredMasterId ?? focusedMasterId ?? selectedMasterId
  const hasActiveBand = activeFocusMasterId !== null

  const zoomAnchor = activeBand?.anchor ?? {
    x: config.viewBoxWidth / 2,
    y: config.viewBoxHeight / 2,
  }
  const originX = (zoomAnchor.x / config.viewBoxWidth) * 100
  const originY = (zoomAnchor.y / config.viewBoxHeight) * 100

  // Restore keyboard focus to the selected Master Floor group after returning from Overview
  useEffect(() => {
    if (focusRestoreTick === 0 || !selectedMasterId) return
    const timer = window.setTimeout(() => {
      bandGroupRefs.current[selectedMasterId]?.focus({ preventScroll: true })
    }, 60)
    return () => window.clearTimeout(timer)
  }, [focusRestoreTick, selectedMasterId])

  const handleStagePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || isTransitioningOut) return
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: none), (pointer: coarse)').matches
    ) {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    setParallax({
      x: Number((normX * 3.5).toFixed(2)),
      y: Number((normY * 2.5).toFixed(2)),
    })
  }

  const handleStagePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    setHoveredMasterId(null)
    setParallax({ x: 0, y: 0 })
  }

  const handleBandKeyDown = (
    event: KeyboardEvent<SVGGElement>,
    band: BuildingFloorBand,
  ) => {
    if (band.status !== 'available') return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelectMasterFloor(band)
      return
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const availableBands = config.bands.filter(
        (item) => item.status === 'available',
      )
      if (availableBands.length <= 1) return
      event.preventDefault()
      const currentIdx = availableBands.findIndex(
        (item) => item.masterFloorId === band.masterFloorId,
      )
      const delta = event.key === 'ArrowUp' ? -1 : 1
      const nextBand =
        availableBands[
          (currentIdx + delta + availableBands.length) % availableBands.length
        ]
      bandGroupRefs.current[nextBand.masterFloorId]?.focus()
    }
  }

  const stageStyle = {
    aspectRatio: `${config.viewBoxWidth} / ${config.viewBoxHeight}`,
    transformOrigin: `${originX.toFixed(2)}% ${originY.toFixed(2)}%`,
    '--parallax-x': `${parallax.x}px`,
    '--parallax-y': `${parallax.y}px`,
  } as CSSProperties

  return (
    <section
      className="building-explorer"
      data-transitioning={isTransitioningOut ? 'true' : 'false'}
      data-selected-master={selectedMasterId ?? ''}
      aria-labelledby="building-explorer-title"
    >
      <header className="building-explorer__header">
        <div className="building-explorer__identity">
          <p className="building-explorer__eyebrow">
            {config.brandTitle} · Hybrid Luxury · 2.5D Elevation
          </p>
          <h1 id="building-explorer-title" className="building-explorer__title">
            {config.viewTitle}
          </h1>
        </div>
        <p className="building-explorer__subtitle">{config.viewSubtitle}</p>
      </header>

      <div className="building-explorer__layout">
        {/* 2.5D Hybrid Building Stage (16:9 locked, pixel-locked image + SVG) */}
        <div className="building-stage-frame">
          <div
            className="building-stage"
            data-transitioning={isTransitioningOut ? 'true' : 'false'}
            data-has-background={config.backgroundImageSrc ? 'true' : 'false'}
            style={stageStyle}
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
          >
            {/* Unified pixel-locked scene wrapper so exterior image and SVG polygons move with 0px drift */}
            <div className="building-stage__scene">
              {/* Layer 1: Approved Exterior Production WebP (LCP priority) OR Fallback Backdrop */}
              {config.backgroundImageSrc ? (
                <img
                  className="building-stage__image"
                  src={config.backgroundImageSrc}
                  alt={config.backgroundImageAlt}
                  width={config.viewBoxWidth}
                  height={config.viewBoxHeight}
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                />
              ) : (
                <div
                  className="building-stage__prototype-backdrop"
                  aria-hidden="true"
                >
                  <div className="building-stage__ambient-glow" />
                  <div className="building-stage__horizon-grid" />
                </div>
              )}

              {/* Layer 2: Calibrated 2-Facade Architectural SVG Floor Selector */}
              <svg
                className="building-stage__svg"
                viewBox={`0 0 ${config.viewBoxWidth} ${config.viewBoxHeight}`}
                preserveAspectRatio="xMidYMid meet"
                role="group"
                aria-label="NIKO Tower Hotel architectural floor bands"
              >
                <defs>
                  <linearGradient
                    id="facade-warm-primary"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F5E6C4" stopOpacity="0.22" />
                    <stop offset="50%" stopColor="#E8D2A6" stopOpacity="0.09" />
                    <stop
                      offset="100%"
                      stopColor="#C9A96E"
                      stopOpacity="0.20"
                    />
                  </linearGradient>
                  <linearGradient
                    id="facade-warm-right"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#E8D2A6" stopOpacity="0.16" />
                    <stop
                      offset="100%"
                      stopColor="#C9A96E"
                      stopOpacity="0.07"
                    />
                  </linearGradient>
                  <linearGradient
                    id="facade-selected-primary"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F5E6C4" stopOpacity="0.30" />
                    <stop offset="50%" stopColor="#E8D2A6" stopOpacity="0.14" />
                    <stop
                      offset="100%"
                      stopColor="#C9A96E"
                      stopOpacity="0.28"
                    />
                  </linearGradient>
                  <linearGradient
                    id="facade-selected-right"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F5E6C4" stopOpacity="0.22" />
                    <stop
                      offset="100%"
                      stopColor="#C9A96E"
                      stopOpacity="0.11"
                    />
                  </linearGradient>
                  <linearGradient
                    id="slab-edge-champagne"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.72" />
                    <stop offset="35%" stopColor="#F5E6C4" stopOpacity="1" />
                    <stop offset="68%" stopColor="#E8D2A6" stopOpacity="0.92" />
                    <stop
                      offset="100%"
                      stopColor="#C9A96E"
                      stopOpacity="0.68"
                    />
                  </linearGradient>
                </defs>

                {/* Interactive Master Floor Architectural Bands (2 linked facades per floorId) */}
                <g
                  className="building-bands"
                  data-has-active={hasActiveBand ? 'true' : 'false'}
                >
                  {config.bands.map((band) => {
                    const isAvailable = band.status === 'available'
                    const isSelected =
                      isAvailable && selectedMasterId === band.masterFloorId
                    const isHovered =
                      isAvailable && hoveredMasterId === band.masterFloorId
                    const isFocused =
                      isAvailable && focusedMasterId === band.masterFloorId
                    const isActive = isSelected || isHovered || isFocused
                    const isDimmed = hasActiveBand && !isActive
                    const state = getBandState(
                      band,
                      isSelected,
                      isHovered,
                      isFocused,
                    )

                    return (
                      <g
                        key={band.id}
                        ref={(node) => {
                          bandGroupRefs.current[band.masterFloorId] = node
                        }}
                        id={`building-floor-${band.masterFloorId}`}
                        className="building-band"
                        data-floor-id={band.floorId}
                        data-master-id={band.masterFloorId}
                        data-status={band.status}
                        data-state={state}
                        data-selected={isSelected ? 'true' : 'false'}
                        data-hovered={isHovered ? 'true' : 'false'}
                        data-focused={isFocused ? 'true' : 'false'}
                        data-dimmed={isDimmed ? 'true' : 'false'}
                        role="button"
                        tabIndex={isAvailable ? 0 : -1}
                        aria-label={band.ariaLabel}
                        aria-pressed={isSelected}
                        aria-disabled={isAvailable ? undefined : 'true'}
                        onPointerEnter={(event) => {
                          if (isAvailable && event.pointerType !== 'touch') {
                            setHoveredMasterId(band.masterFloorId)
                          }
                        }}
                        onPointerLeave={(event) => {
                          if (isAvailable && event.pointerType !== 'touch') {
                            setHoveredMasterId((current) =>
                              current === band.masterFloorId ? null : current,
                            )
                          }
                        }}
                        onFocus={() => {
                          if (isAvailable) {
                            setFocusedMasterId(band.masterFloorId)
                          }
                        }}
                        onBlur={() => {
                          setFocusedMasterId((current) =>
                            current === band.masterFloorId ? null : current,
                          )
                        }}
                        onClick={() => {
                          if (isAvailable) {
                            onSelectMasterFloor(band)
                          }
                        }}
                        onKeyDown={(event) => handleBandKeyDown(event, band)}
                      >
                        {/* Linked primary-facade & right-facade polygons sharing unified floorId state */}
                        {band.polygons.map((poly) => (
                          <polygon
                            key={`${band.id}-${poly.role}`}
                            className={`building-band__polygon building-band__polygon--${poly.role}`}
                            data-facade-role={poly.role}
                            points={poly.points}
                          />
                        ))}

                        {/* Architectural Champagne Gold slab-edge lighting (top & bottom structural slabs) */}
                        <polyline
                          className="building-band__slab-edge building-band__slab-edge--top"
                          points={band.topSlabLine}
                          fill="none"
                          pointerEvents="none"
                        />
                        <polyline
                          className="building-band__slab-edge building-band__slab-edge--bottom"
                          points={band.bottomSlabLine}
                          fill="none"
                          pointerEvents="none"
                        />

                        {/* Architectural callout pointer positioned cleanly in the dark sky to the right */}
                        <g
                          className="building-band__callout"
                          pointerEvents="none"
                          aria-hidden="true"
                        >
                          <line
                            className="building-band__leader"
                            x1={band.calloutOrigin.x}
                            y1={band.calloutOrigin.y}
                            x2={band.calloutOrigin.x + 56}
                            y2={band.calloutOrigin.y}
                          />
                          <circle
                            className="building-band__dot"
                            cx={band.calloutOrigin.x}
                            cy={band.calloutOrigin.y}
                            r={isAvailable ? 4.5 : 3}
                          />
                          <text
                            className="building-band__code-label"
                            x={band.calloutOrigin.x + 68}
                            y={band.calloutOrigin.y - 3}
                          >
                            {band.code.toUpperCase()}
                          </text>
                          <text
                            className="building-band__cat-label"
                            x={band.calloutOrigin.x + 68}
                            y={band.calloutOrigin.y + 15}
                          >
                            {band.category}
                            {isAvailable ? ' · Active' : ' · Planned'}
                          </text>
                        </g>
                      </g>
                    )
                  })}
                </g>
              </svg>
            </div>
          </div>

          {/* Fallback asset-status footer (hidden automatically when production exterior image is present) */}
          {!config.backgroundImageSrc ? (
            <div className="building-stage__asset-badge" role="note">
              <span className="building-stage__asset-dot" aria-hidden="true" />
              <span>
                Prototype Elevation · Awaiting Exterior Asset (
                {config.missingAssetPath})
              </span>
            </div>
          ) : null}
        </div>

        {/* Synchronized Master Floor Selector Panel (Primary Touch Target on Mobile, Tablet Portrait & Tablet Landscape) */}
        <aside
          className="building-selector"
          aria-label="Master Floor selector"
        >
          <div className="building-selector__header">
            <span className="building-selector__eyebrow">
              Master Floor Collection
            </span>
            <span className="building-selector__count">1 of 5 active</span>
          </div>

          <div
            className="building-selector__list"
            role="group"
            aria-label="Select a Master Floor"
          >
            {config.bands.map((band) => {
              const isAvailable = band.status === 'available'
              const isSelected =
                isAvailable && selectedMasterId === band.masterFloorId
              const isHovered =
                isAvailable && hoveredMasterId === band.masterFloorId

              return (
                <button
                  key={band.id}
                  type="button"
                  className="building-selector__item"
                  data-floor-id={band.floorId}
                  data-master-id={band.masterFloorId}
                  data-status={band.status}
                  data-selected={isSelected ? 'true' : 'false'}
                  data-hovered={isHovered ? 'true' : 'false'}
                  aria-pressed={isSelected}
                  disabled={!isAvailable}
                  onPointerEnter={(event) => {
                    if (isAvailable && event.pointerType !== 'touch') {
                      setHoveredMasterId(band.masterFloorId)
                    }
                  }}
                  onPointerLeave={(event) => {
                    if (isAvailable && event.pointerType !== 'touch') {
                      setHoveredMasterId((current) =>
                        current === band.masterFloorId ? null : current,
                      )
                    }
                  }}
                  onFocus={() => {
                    if (isAvailable) {
                      setFocusedMasterId(band.masterFloorId)
                    }
                  }}
                  onBlur={() => {
                    setFocusedMasterId((current) =>
                      current === band.masterFloorId ? null : current,
                    )
                  }}
                  onClick={() => {
                    if (isAvailable) {
                      onSelectMasterFloor(band)
                    }
                  }}
                >
                  <span className="building-selector__item-top">
                    <span className="building-selector__code">{band.code}</span>
                    <span
                      className={`building-selector__badge building-selector__badge--${band.status}`}
                    >
                      {isAvailable ? 'Available' : 'Coming Later'}
                    </span>
                  </span>
                  <span className="building-selector__category">
                    {band.category}
                  </span>
                  <span className="building-selector__cue">
                    {band.identityCue}
                  </span>
                </button>
              )
            })}
          </div>

          <p className="building-selector__note">
            Architectural bands map the five approved Master Floor identities
            (OD-03). Final floor numbering and Derived Floor assignment remain
            pending owner approval.
          </p>
        </aside>
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {selectedMasterId === 'master-01'
          ? 'Master 01 Superior selected in Building Explorer.'
          : 'Building Explorer ready. Select Master 01 Superior to enter Floor Overview.'}
      </div>
    </section>
  )
}
