import { useEffect, useRef } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import type {
  FloorHotspotZone,
  HotspotAnchor,
  MasterFloorOverviewConfig,
} from '../types/floor'

export interface FloorOverviewHotspotsProps {
  readonly floor: MasterFloorOverviewConfig
  readonly selectedZoneId: string | null
  readonly hoveredZoneId: string | null
  readonly isVisible: boolean
  readonly zoomOrigin: HotspotAnchor
  readonly focusRestoreTick: number
  readonly onSelectZone: (zoneId: string | null) => void
  readonly onHoverZone: (zoneId: string | null) => void
}

function getHotspotState(
  zone: FloorHotspotZone,
  isSelected: boolean,
  isHovered: boolean,
): 'disabled' | 'selected' | 'hovered' | 'default' {
  if (zone.disabled) return 'disabled'
  if (isSelected) return 'selected'
  if (isHovered) return 'hovered'
  return 'default'
}

export function FloorOverviewHotspots({
  floor,
  selectedZoneId,
  hoveredZoneId,
  isVisible,
  zoomOrigin,
  focusRestoreTick,
  onSelectZone,
  onHoverZone,
}: FloorOverviewHotspotsProps) {
  const polygonRefs = useRef<Record<string, SVGPolygonElement | null>>({})

  const enabledZones = floor.zones.filter((zone) => !zone.disabled)

  // Restore keyboard focus to the last-explored zone polygon when returning from Room Detail
  useEffect(() => {
    if (!isVisible || focusRestoreTick === 0 || !selectedZoneId) return
    const timer = window.setTimeout(() => {
      polygonRefs.current[selectedZoneId]?.focus({ preventScroll: true })
    }, 60)
    return () => window.clearTimeout(timer)
  }, [isVisible, focusRestoreTick, selectedZoneId])

  const focusEnabledZoneByIndex = (nextIndex: number) => {
    if (enabledZones.length === 0) return
    const wrappedIndex =
      ((nextIndex % enabledZones.length) + enabledZones.length) %
      enabledZones.length
    const targetZone = enabledZones[wrappedIndex]
    polygonRefs.current[targetZone.id]?.focus()
  }

  const handlePolygonKeyDown = (
    event: KeyboardEvent<SVGPolygonElement>,
    zone: FloorHotspotZone,
  ) => {
    if (zone.disabled || !isVisible) return

    const currentEnabledIndex = enabledZones.findIndex(
      (candidate) => candidate.id === zone.id,
    )

    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault()
        onSelectZone(zone.id)
        break
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault()
        focusEnabledZoneByIndex(currentEnabledIndex + 1)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault()
        focusEnabledZoneByIndex(currentEnabledIndex - 1)
        break
      case 'Home':
        event.preventDefault()
        focusEnabledZoneByIndex(0)
        break
      case 'End':
        event.preventDefault()
        focusEnabledZoneByIndex(enabledZones.length - 1)
        break
      case 'Escape':
        event.preventDefault()
        onSelectZone(null)
        break
      default:
        break
    }
  }

  const handlePointerEnter = (
    event: PointerEvent<SVGPolygonElement>,
    zone: FloorHotspotZone,
  ) => {
    if (zone.disabled || !isVisible || event.pointerType === 'touch') return
    onHoverZone(zone.id)
  }

  const handlePointerLeave = (
    event: PointerEvent<SVGPolygonElement>,
    zone: FloorHotspotZone,
  ) => {
    if (zone.disabled || event.pointerType === 'touch') return
    onHoverZone(null)
  }

  const originXPercent = (zoomOrigin.x / floor.viewBoxWidth) * 100
  const originYPercent = (zoomOrigin.y / floor.viewBoxHeight) * 100

  return (
    <div
      className="floor-overview-layer"
      data-visible={isVisible ? 'true' : 'false'}
      style={{
        transformOrigin: `${originXPercent.toFixed(2)}% ${originYPercent.toFixed(2)}%`,
      }}
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
      <img
        className="floor-stage__image"
        src={floor.overviewImageSrc}
        alt={floor.overviewImageAlt}
        width={floor.viewBoxWidth}
        height={floor.viewBoxHeight}
        draggable={false}
      />

      <svg
        className="floor-stage__svg"
        viewBox={`0 0 ${floor.viewBoxWidth} ${floor.viewBoxHeight}`}
        preserveAspectRatio="xMidYMid meet"
        role="group"
        aria-label={`${floor.code} ${floor.title} interactive floor zones`}
        onPointerLeave={(event) => {
          if (event.pointerType !== 'touch') {
            onHoverZone(null)
          }
        }}
      >
        {floor.zones.map((zone) => {
          const isDisabled = Boolean(zone.disabled)
          const isSelected = !isDisabled && selectedZoneId === zone.id
          const isHovered = !isDisabled && hoveredZoneId === zone.id
          const state = getHotspotState(zone, isSelected, isHovered)

          return (
            <g
              key={zone.id}
              className="floor-hotspot"
              data-zone-id={zone.id}
              data-state={state}
              data-selected={isSelected ? 'true' : 'false'}
              data-hovered={isHovered ? 'true' : 'false'}
              data-disabled={isDisabled ? 'true' : 'false'}
            >
              <polygon
                ref={(node) => {
                  polygonRefs.current[zone.id] = node
                }}
                id={`hotspot-polygon-${zone.id}`}
                className="floor-hotspot__polygon"
                points={zone.points}
                role="button"
                tabIndex={isDisabled || !isVisible ? -1 : 0}
                aria-label={zone.ariaLabel}
                aria-pressed={isSelected}
                aria-disabled={isDisabled ? 'true' : undefined}
                data-zone-id={zone.id}
                data-state={state}
                data-selected={isSelected ? 'true' : 'false'}
                data-hovered={isHovered ? 'true' : 'false'}
                onPointerEnter={(event) => handlePointerEnter(event, zone)}
                onPointerLeave={(event) => handlePointerLeave(event, zone)}
                onClick={() => {
                  if (!isDisabled && isVisible) {
                    onSelectZone(zone.id)
                  }
                }}
                onKeyDown={(event) => handlePolygonKeyDown(event, zone)}
              />

              <g
                className="floor-hotspot__anchor"
                transform={`translate(${zone.anchor.x}, ${zone.anchor.y})`}
                pointerEvents="none"
                aria-hidden="true"
              >
                <circle
                  className="floor-hotspot__anchor-ring"
                  cx={0}
                  cy={0}
                  r={16}
                />
                <circle
                  className="floor-hotspot__anchor-core"
                  cx={0}
                  cy={0}
                  r={5.5}
                />
              </g>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
