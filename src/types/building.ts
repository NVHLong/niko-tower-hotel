import type { HotspotAnchor } from './floor'

export type MasterFloorStatus = 'available' | 'coming-soon'

export type BuildingFacadeRole = 'primary-facade' | 'right-facade'

export interface BuildingFacadePolygon {
  readonly role: BuildingFacadeRole
  /** SVG polygon coordinates in the building viewBox space */
  readonly points: string
}

export interface BuildingFloorBand {
  readonly id: string
  /** Architectural floor group identifier shared across linked facade polygons */
  readonly floorId: string
  readonly masterFloorId: string
  readonly code: string
  readonly category: string
  /** Approved high-level design personality (OD-03); no unapproved specs or floor numbers */
  readonly identityCue: string
  readonly status: MasterFloorStatus
  /** Linked facade polygons (primary curved facade + receding right facade) sharing floorId */
  readonly polygons: readonly BuildingFacadePolygon[]
  /** Continuous top structural slab polyline spanning primary + right facades */
  readonly topSlabLine: string
  /** Continuous bottom structural slab polyline spanning primary + right facades */
  readonly bottomSlabLine: string
  /** Focal anchor in viewBox units used for controlled 2.5D directional zoom */
  readonly anchor: HotspotAnchor
  /** Callout leader attachment point just outside the right facade edge */
  readonly calloutOrigin: HotspotAnchor
  readonly ariaLabel: string
}

export interface BuildingExplorerConfig {
  readonly id: string
  readonly brandTitle: string
  readonly viewTitle: string
  readonly viewSubtitle: string
  /**
   * Production exterior architectural image path (e.g. '/media/exterior-floor-selector.webp').
   * Null only when falling back to schematic prototype elevation.
   */
  readonly backgroundImageSrc: string | null
  readonly backgroundImageAlt: string
  readonly missingAssetPath: string
  readonly viewBoxWidth: number
  readonly viewBoxHeight: number
  readonly bands: readonly BuildingFloorBand[]
}
