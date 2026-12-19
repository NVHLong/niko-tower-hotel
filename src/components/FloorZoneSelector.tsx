import { useRef } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import type { FloorHotspotZone, MasterFloorOverviewConfig } from '../types/floor'

export type FloorViewMode = 'overview' | 'detail'

export interface FloorZoneSelectorProps {
  readonly floor: MasterFloorOverviewConfig
  readonly viewMode: FloorViewMode
  readonly selectedZoneId: string | null
  readonly hoveredZoneId: string | null
  readonly onSelectZone: (zoneId: string | null) => void
  readonly onHoverZone: (zoneId: string | null) => void
  readonly onBackToOverview: () => void
}

export function FloorZoneSelector({
  floor,
  viewMode,
  selectedZoneId,
  hoveredZoneId,
  onSelectZone,
  onHoverZone,
  onBackToOverview,
}: FloorZoneSelectorProps) {
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const enabledZones = floor.zones.filter((zone) => !zone.disabled)
  const selectedZone =
    floor.zones.find((zone) => zone.id === selectedZoneId && !zone.disabled) ??
    null
  const hoveredZone =
    floor.zones.find((zone) => zone.id === hoveredZoneId && !zone.disabled) ??
    null

  const isDetailMode = viewMode === 'detail' && Boolean(selectedZone)
  const displayedZone = isDetailMode
    ? selectedZone
    : (hoveredZone ?? selectedZone)
  const isShowingPreviewOnly =
    !isDetailMode && Boolean(hoveredZone) && hoveredZone?.id !== selectedZone?.id

  const focusEnabledButtonByIndex = (nextIndex: number) => {
    if (enabledZones.length === 0) return
    const wrappedIndex =
      ((nextIndex % enabledZones.length) + enabledZones.length) %
      enabledZones.length
    const targetZone = enabledZones[wrappedIndex]
    buttonRefs.current[targetZone.id]?.focus()
  }

  const handleButtonKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    zone: FloorHotspotZone,
  ) => {
    if (zone.disabled) return

    const currentEnabledIndex = enabledZones.findIndex(
      (candidate) => candidate.id === zone.id,
    )

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault()
        focusEnabledButtonByIndex(currentEnabledIndex + 1)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault()
        focusEnabledButtonByIndex(currentEnabledIndex - 1)
        break
      case 'Home':
        event.preventDefault()
        focusEnabledButtonByIndex(0)
        break
      case 'End':
        event.preventDefault()
        focusEnabledButtonByIndex(enabledZones.length - 1)
        break
      case 'Escape':
        event.preventDefault()
        if (isDetailMode) {
          onBackToOverview()
        } else {
          onSelectZone(null)
        }
        break
      default:
        break
    }
  }

  const handlePointerEnter = (
    event: PointerEvent<HTMLButtonElement>,
    zone: FloorHotspotZone,
  ) => {
    if (zone.disabled || event.pointerType === 'touch') return
    onHoverZone(zone.id)
  }

  const handlePointerLeave = (
    event: PointerEvent<HTMLButtonElement>,
    zone: FloorHotspotZone,
  ) => {
    if (zone.disabled || event.pointerType === 'touch') return
    onHoverZone(null)
  }

  const liveAnnouncement = isDetailMode && selectedZone
    ? `${selectedZone.name} detail view opened. ${selectedZone.placement}.`
    : selectedZone
      ? `Returned to ${floor.category} Floor Overview. ${selectedZone.name} highlighted.`
      : `${floor.category} Floor Overview ready. Select a zone to explore.`

  return (
    <div className="zone-panel" data-view-mode={viewMode}>
      <div className="zone-panel__controls">
        <div className="zone-panel__header">
          <span className="zone-panel__eyebrow">
            {isDetailMode ? 'Explore Other Zones' : 'Interactive Zones'}
          </span>

          {isDetailMode ? (
            <button
              type="button"
              className="zone-panel__action"
              onClick={onBackToOverview}
            >
              &larr; Floor Overview
            </button>
          ) : selectedZone ? (
            <button
              type="button"
              className="zone-panel__clear"
              onClick={() => onSelectZone(null)}
            >
              Clear highlight
            </button>
          ) : (
            <span className="zone-panel__hint">
              Select on plan or choose below
            </span>
          )}
        </div>

        <div
          className="zone-selector"
          role="group"
          aria-label={`${floor.code} ${floor.title} zone selector`}
        >
          {floor.zones.map((zone, index) => {
            const isDisabled = Boolean(zone.disabled)
            const isSelected = !isDisabled && selectedZoneId === zone.id
            const isHovered = !isDisabled && hoveredZoneId === zone.id
            const indexLabel = String(index + 1).padStart(2, '0')

            return (
              <button
                key={zone.id}
                ref={(node) => {
                  buttonRefs.current[zone.id] = node
                }}
                type="button"
                className="zone-selector__button"
                data-zone-id={zone.id}
                data-selected={isSelected ? 'true' : 'false'}
                data-hovered={isHovered ? 'true' : 'false'}
                aria-pressed={isSelected}
                disabled={isDisabled}
                onPointerEnter={(event) => handlePointerEnter(event, zone)}
                onPointerLeave={(event) => handlePointerLeave(event, zone)}
                onClick={() => {
                  if (!isDisabled) {
                    onSelectZone(zone.id)
                  }
                }}
                onKeyDown={(event) => handleButtonKeyDown(event, zone)}
              >
                <span className="zone-selector__index" aria-hidden="true">
                  {indexLabel}
                </span>
                <span className="zone-selector__label">{zone.name}</span>
                <span
                  className="zone-selector__indicator"
                  aria-hidden="true"
                />
              </button>
            )
          })}
        </div>
      </div>

      <div
        className="zone-readout"
        data-active-zone={selectedZone?.id ?? ''}
        data-view-mode={viewMode}
        data-preview-only={isShowingPreviewOnly ? 'true' : 'false'}
      >
        {displayedZone ? (
          <>
            <div className="zone-readout__meta">
              <span className="zone-readout__status">
                {isDetailMode
                  ? 'Room Detail View'
                  : isShowingPreviewOnly
                    ? 'Hover Preview'
                    : 'Last Explored Zone'}
              </span>
              <span className="zone-readout__placement">
                {displayedZone.placement}
              </span>
            </div>
            <h2 className="zone-readout__title">{displayedZone.name}</h2>
            <p className="zone-readout__scope">{displayedZone.scope}</p>
          </>
        ) : (
          <>
            <div className="zone-readout__meta">
              <span className="zone-readout__status">Floor Overview Ready</span>
              <span className="zone-readout__placement">
                {floor.zones.length} interactive zones · Entrance Foyer
                non-interactive
              </span>
            </div>
            <h2 className="zone-readout__title">
              {floor.code} — {floor.title}
            </h2>
            <p className="zone-readout__scope">
              Select Bedroom, Living Area, or Bathroom on the architectural plan
              or through the zone selector to enter the interior detail view.
            </p>
          </>
        )}
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>
    </div>
  )
}
