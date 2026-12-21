export type ZoneRequirement = 'mandatory' | 'optional'

export interface HotspotAnchor {
  readonly x: number
  readonly y: number
}

export type PinLabelDirection = 'up-left' | 'up-right' | 'down-left' | 'down-right'

export interface FloorHotspotZone {
  readonly id: 'bedroom' | 'living-area' | 'bathroom' | (string & {})
  readonly name: string
  readonly requirement: ZoneRequirement
  /** SVG polygon vertex list calibrated to the floor viewBox coordinate space */
  readonly points: string
  /** Anchor coordinates strictly inside the polygon in viewBox units */
  readonly anchor: HotspotAnchor
  /** Percentage pin coordinates (0-100) for hairline overview pins & Layer 2 zoom origin */
  readonly pinAnchor: HotspotAnchor
  /** Hairline leader direction so pin labels sit cleanly on dark background */
  readonly pinLabelDirection: PinLabelDirection
  /** Concise English description of the zone boundary and fixtures */
  readonly scope: string
  /** Short spatial placement cue in English */
  readonly placement: string
  /** Accessible label for assistive technologies */
  readonly ariaLabel: string
  /** Standardized production Room Detail image path under public/media */
  readonly detailImageSrc?: string
  /** Accessible description for the zone's Room Detail photograph */
  readonly detailImageAlt?: string
  /** Optional disabled state supported by the shared hotspot system */
  readonly disabled?: boolean
}

export interface MasterFloorOverviewConfig {
  readonly id: string
  readonly code: string
  readonly title: string
  readonly category: string
  readonly designDirection: string
  readonly overviewImageSrc: string
  readonly overviewImageAlt: string
  readonly viewBoxWidth: number
  readonly viewBoxHeight: number
  readonly overviewOnly?: boolean
  readonly zones: readonly FloorHotspotZone[]
}
