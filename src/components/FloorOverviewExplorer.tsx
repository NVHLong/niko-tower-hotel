import { useCallback, useEffect, useState } from 'react'
import type { HotspotAnchor, MasterFloorOverviewConfig } from '../types/floor'
import { FloorOverviewHotspots } from './FloorOverviewHotspots'
import { FloorZoneSelector } from './FloorZoneSelector'
import type { FloorViewMode } from './FloorZoneSelector'
import { RoomDetailView } from './RoomDetailView'
import './FloorOverviewExplorer.css'

export interface FloorOverviewExplorerProps {
  readonly floor: MasterFloorOverviewConfig
  readonly initialSelectedZoneId?: string | null
  readonly onBackToBuilding?: () => void
}

/**
 * Reusable Master Floor Experience container (Overview <-> Room Detail).
 *
 * Owns single source-of-truth React state (`viewMode`, `selectedZoneId`, `hoveredZoneId`)
 * driving the calibrated SVG hotspot overlay, GPU-composited Overview <-> Detail
 * zoom/crossfade transitions, and the synchronized Zone Selector.
 * Data-driven and ready to reuse across Master 01–05 without floor-specific hardcoding.
 */
export function FloorOverviewExplorer({
  floor,
  initialSelectedZoneId = null,
  onBackToBuilding,
}: FloorOverviewExplorerProps) {
  const defaultOrigin: HotspotAnchor = {
    x: floor.viewBoxWidth / 2,
    y: floor.viewBoxHeight / 2,
  }

  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(
    initialSelectedZoneId,
  )
  const [viewMode, setViewMode] = useState<FloorViewMode>(
    initialSelectedZoneId ? 'detail' : 'overview',
  )
  const [hoveredZoneId, setHoveredZoneId] = useState<string | null>(null)
  const [zoomOrigin, setZoomOrigin] = useState<HotspotAnchor>(defaultOrigin)
  const [focusRestoreTick, setFocusRestoreTick] = useState(0)

  const selectedZone =
    floor.zones.find((zone) => zone.id === selectedZoneId && !zone.disabled) ??
    null

  // Keep state coherent if a parent Floor Selector switches to a different Master Floor
  useEffect(() => {
    setViewMode(initialSelectedZoneId ? 'detail' : 'overview')
    setSelectedZoneId(initialSelectedZoneId)
    setHoveredZoneId(null)
    setZoomOrigin({
      x: floor.viewBoxWidth / 2,
      y: floor.viewBoxHeight / 2,
    })
  }, [floor.id, floor.viewBoxWidth, floor.viewBoxHeight, initialSelectedZoneId])

  // Selectively preload only the active Master Floor's Room Detail images after idle
  useEffect(() => {
    const detailUrls = floor.zones
      .filter((zone) => !zone.disabled && Boolean(zone.detailImageSrc))
      .map((zone) => zone.detailImageSrc as string)

    if (detailUrls.length === 0) return

    let cancelled = false
    const preloadAll = () => {
      if (cancelled) return
      for (const src of detailUrls) {
        const img = new Image()
        img.decoding = 'async'
        img.src = src
      }
    }

    const timer = window.setTimeout(preloadAll, 250)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [floor.id, floor.zones])

  const handleBackToOverview = useCallback(() => {
    setViewMode('overview')
    setHoveredZoneId(null)
    setFocusRestoreTick((tick) => tick + 1)
  }, [])

  // Support global Escape key while in Room Detail view to return smoothly to Floor Overview
  useEffect(() => {
    if (viewMode !== 'detail') return

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        handleBackToOverview()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [viewMode, handleBackToOverview])

  const handleSelectZone = useCallback(
    (zoneId: string | null) => {
      if (zoneId === null) {
        setSelectedZoneId(null)
        setViewMode('overview')
        setHoveredZoneId(null)
        return
      }

      const matchingZone = floor.zones.find(
        (zone) => zone.id === zoneId && !zone.disabled,
      )
      if (!matchingZone) return

      setZoomOrigin(matchingZone.anchor)
      setSelectedZoneId(matchingZone.id)
      setHoveredZoneId(null)
      setViewMode('detail')
    },
    [floor.zones],
  )

  const handleHoverZone = useCallback(
    (zoneId: string | null) => {
      if (zoneId === null) {
        setHoveredZoneId(null)
        return
      }

      const matchingZone = floor.zones.find(
        (zone) => zone.id === zoneId && !zone.disabled,
      )
      setHoveredZoneId(matchingZone ? matchingZone.id : null)
    },
    [floor.zones],
  )

  const isDetailView = viewMode === 'detail' && Boolean(selectedZone)

  return (
    <section
      className="floor-explorer"
      data-floor-id={floor.id}
      data-view-mode={isDetailView ? 'detail' : 'overview'}
      aria-labelledby={`floor-heading-${floor.id}`}
    >
      <header className="floor-explorer__header">
        <div className="floor-explorer__identity">
          <p className="floor-explorer__eyebrow">
            {floor.code} · {floor.designDirection}
            {isDetailView && selectedZone ? ` · ${selectedZone.name}` : ''}
          </p>
          <h1
            id={`floor-heading-${floor.id}`}
            className="floor-explorer__title"
          >
            {isDetailView && selectedZone
              ? `${floor.category} — ${selectedZone.name}`
              : `${floor.category} Floor Overview`}
          </h1>
        </div>

        <div className="floor-explorer__header-actions">
          {onBackToBuilding ? (
            <button
              type="button"
              className="floor-explorer__building-back"
              onClick={onBackToBuilding}
            >
              &larr; Building View
            </button>
          ) : null}
          <p
            className="floor-explorer__badge"
            aria-label="NIKO Tower Hotel concept"
          >
            NIKO TOWER HOTEL
          </p>
        </div>
      </header>

      <div className="floor-stage-frame">
        <div
          className="floor-stage"
          data-view-mode={isDetailView ? 'detail' : 'overview'}
          style={{
            aspectRatio: `${floor.viewBoxWidth} / ${floor.viewBoxHeight}`,
          }}
        >
          <FloorOverviewHotspots
            floor={floor}
            selectedZoneId={selectedZoneId}
            hoveredZoneId={hoveredZoneId}
            isVisible={!isDetailView}
            zoomOrigin={zoomOrigin}
            focusRestoreTick={focusRestoreTick}
            onSelectZone={handleSelectZone}
            onHoverZone={handleHoverZone}
          />

          <RoomDetailView
            floor={floor}
            activeZone={selectedZone}
            isVisible={isDetailView}
            onBackToOverview={handleBackToOverview}
          />
        </div>
      </div>

      <FloorZoneSelector
        floor={floor}
        viewMode={isDetailView ? 'detail' : 'overview'}
        selectedZoneId={selectedZoneId}
        hoveredZoneId={hoveredZoneId}
        onSelectZone={handleSelectZone}
        onHoverZone={handleHoverZone}
        onBackToOverview={handleBackToOverview}
      />
    </section>
  )
}
