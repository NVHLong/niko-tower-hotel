import type { BuildingExplorerConfig } from '../types/building'
import { assetUrl } from '../utils/assetUrl'

/**
 * 2.5D Hybrid Building Explorer configuration (Task 08H).
 *
 * Governance & Architectural Alignment Notes:
 * - Uses the watermark-cleaned production WebP render '/media/exterior-floor-selector.webp'
 *   (1600x900) derived locally from references/generated/exterior/EXTERIOR_BUILDING_V1.webp.
 * - Each of the 5 Master Floor bands links TWO calibrated polygons sharing the same floorId:
 *   (1) 'primary-facade': curved front/corner balconies (x: 708 -> 744 -> 814 -> 859)
 *   (2) 'right-facade': receding right elevation with hanging greenery bays (x: 859 -> 1041)
 * - Bands follow actual horizontal slab fascias and two-point perspective convergence
 *   (3 full residential stories per Master Floor band across the 15-story shaft).
 * - Bands represent the 5 approved Master Floor identities (OD-03) ONLY; no real floor
 *   numbers or Derived Floor mappings are assigned.
 * - Only Master 01 — Superior is active and connected to FloorOverviewExplorer.
 */
export const NIKO_BUILDING_PROTOTYPE: BuildingExplorerConfig = {
  id: 'niko-tower-building-prototype',
  brandTitle: 'NIKO TOWER HOTEL',
  viewTitle: '2.5D Building Explorer',
  viewSubtitle:
    'Interactive architectural facade · Select an available Master Floor band to enter its Floor Overview.',
  backgroundImageSrc: assetUrl('media/exterior-floor-selector.webp'),
  backgroundImageAlt:
    'NIKO Tower Hotel nighttime Golden Luxury three-quarter exterior architectural elevation with illuminated rooftop pergola, curved corner balconies, and horizontal slab bands.',
  missingAssetPath: assetUrl('media/exterior-floor-selector.webp'),
  viewBoxWidth: 1600,
  viewBoxHeight: 900,
  bands: [
    {
      id: 'band-master-05',
      floorId: 'floor-master-05',
      masterFloorId: 'master-05',
      code: '05',
      category: 'Signature Suite',
      identityCue: 'Sky Penthouse Residence',
      status: 'available',
      polygons: [
        {
          role: 'primary-facade',
          points:
            '708,152 744,141 814,141 859,153 859,239 814,230 744,230 708,236',
        },
        {
          role: 'right-facade',
          points: '859,153 1041,197 1041,273 859,239',
        },
      ],
      topSlabLine: '708,152 744,141 814,141 859,153 1041,197',
      bottomSlabLine: '708,236 744,230 814,230 859,239 1041,273',
      anchor: { x: 859, y: 186 },
      calloutOrigin: { x: 1047, y: 236 },
      ariaLabel:
        '05 — Signature Suite (Sky Penthouse Residence) — Open Spatial Overview',
    },
    {
      id: 'band-master-04',
      floorId: 'floor-master-04',
      masterFloorId: 'master-04',
      code: '04',
      category: 'Premium Suite',
      identityCue: 'Dual-Zone Corner Suite',
      status: 'available',
      polygons: [
        {
          role: 'primary-facade',
          points:
            '708,240 744,234 814,234 859,243 859,329 814,323 744,323 708,326',
        },
        {
          role: 'right-facade',
          points: '859,243 1041,277 1041,349 859,329',
        },
      ],
      topSlabLine: '708,240 744,234 814,234 859,243 1041,277',
      bottomSlabLine: '708,326 744,323 814,323 859,329 1041,349',
      anchor: { x: 859, y: 278 },
      calloutOrigin: { x: 1047, y: 313 },
      ariaLabel:
        '04 — Premium Suite (Dual-Zone Corner Suite) — Enter Floor Overview and Room Details',
    },
    {
      id: 'band-master-03',
      floorId: 'floor-master-03',
      masterFloorId: 'master-03',
      code: '03',
      category: 'Executive',
      identityCue: 'Corner Panorama Suite',
      status: 'available',
      polygons: [
        {
          role: 'primary-facade',
          points:
            '708,330 744,327 814,327 859,333 859,420 814,419 744,419 708,419',
        },
        {
          role: 'right-facade',
          points: '859,333 1041,353 1041,428 859,420',
        },
      ],
      topSlabLine: '708,330 744,327 814,327 859,333 1041,353',
      bottomSlabLine: '708,419 744,419 814,419 859,420 1041,428',
      anchor: { x: 859, y: 373 },
      calloutOrigin: { x: 1047, y: 390 },
      ariaLabel:
        '03 — Executive (Corner Panorama Suite) — Enter Floor Overview and Room Details',
    },
    {
      id: 'band-master-02',
      floorId: 'floor-master-02',
      masterFloorId: 'master-02',
      code: '02',
      category: 'Deluxe',
      identityCue: 'Open-Plan Lounge Suite',
      status: 'available',
      polygons: [
        {
          role: 'primary-facade',
          points:
            '708,423 744,423 814,423 859,424 859,516 814,519 744,519 708,515',
        },
        {
          role: 'right-facade',
          points: '859,424 1041,432 1041,506 859,516',
        },
      ],
      topSlabLine: '708,423 744,423 814,423 859,424 1041,432',
      bottomSlabLine: '708,515 744,519 814,519 859,516 1041,506',
      anchor: { x: 859, y: 471 },
      calloutOrigin: { x: 1047, y: 469 },
      ariaLabel:
        '02 — Deluxe (Open-Plan Lounge Suite) — Enter Floor Overview and Room Details',
    },
    {
      id: 'band-master-01',
      floorId: 'floor-master-01',
      masterFloorId: 'master-01',
      code: '01',
      category: 'Superior',
      identityCue: 'Warm Minimalism',
      status: 'available',
      polygons: [
        {
          role: 'primary-facade',
          points:
            '708,519 744,523 814,523 859,520 859,617 814,624 744,624 708,616',
        },
        {
          role: 'right-facade',
          points: '859,520 1041,510 1041,588 859,617',
        },
      ],
      topSlabLine: '708,519 744,523 814,523 859,520 1041,510',
      bottomSlabLine: '708,616 744,624 814,624 859,617 1041,588',
      anchor: { x: 859, y: 572 },
      calloutOrigin: { x: 1047, y: 548 },
      ariaLabel:
        'Master 01 — Superior (Available) — Enter Floor Overview and Room Details',
    },
  ],
}
