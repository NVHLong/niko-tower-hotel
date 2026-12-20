import type { MasterFloorOverviewConfig } from '../types/floor'
import { assetUrl } from '../utils/assetUrl'

/**
 * Calibrated Master 01 — Superior Floor Overview configuration.
 *
 * Coordinates are locked 1:1 to MASTER_01_SUPERIOR_VB.webp (1600 x 900)
 * and MASTER_01_SUPERIOR_HOTSPOTS.svg (Task 08C-2.7).
 *
 * Entrance Foyer is intentionally excluded from interactive hotspots per
 * approved Floor Experience Blueprint (OD-03) and Geometry Lock decisions.
 */
export const MASTER_01_SUPERIOR: MasterFloorOverviewConfig = {
  id: 'master-01',
  code: '01',
  title: 'Superior Suite',
  category: 'Superior',
  designDirection: 'Warm Minimalism',
  overviewImageSrc: assetUrl('media/master-01-overview.webp'),
  overviewImageAlt:
    'Architectural isometric cutaway overview of the 01 Superior suite showing the Bedroom, Living Area, Bathroom, and Entrance Foyer.',
  viewBoxWidth: 1600,
  viewBoxHeight: 900,
  zones: [
    {
      id: 'bedroom',
      name: 'Bedroom',
      requirement: 'mandatory',
      points:
        '776,386 954,286 1008,296 1196,412 1206,454 1136,496 1126,454 1086,426 1084,406 1028,376 912,456',
      anchor: { x: 974, y: 386 },
      pinAnchor: { x: 65, y: 34 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'up-right',
      placement: 'Rear-right corner · Panoramic chamfered glazing',
      scope:
        'Far sleeping sanctuary featuring a king-size bed, bedside circulation, and warm oak flooring extending to the dual-panel chamfered corner window.',
      ariaLabel: 'Bedroom — Select Bedroom zone',
      detailImageSrc: assetUrl('media/master-01-zone-bedroom.webp'),
      detailImageAlt:
        'Eye-level interior view of the 01 Superior Bedroom featuring a king-size bed, vertical fluted walnut headboard wall, warm indirect lighting, and chamfered panoramic nighttime city window.',
    },
    {
      id: 'living-area',
      name: 'Living Area',
      requirement: 'mandatory',
      points: '620,506 764,402 898,472 736,576',
      anchor: { x: 754, y: 492 },
      pinAnchor: { x: 53, y: 48 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'up-left',
      placement: 'Central lounge · Open floor transition',
      scope:
        'Central open lounge connecting the entry corridor and sleeping sanctuary, furnished with a bouclé sofa, round stone coffee table, and slim walnut console.',
      ariaLabel: 'Living Area — Select Living Area zone',
      detailImageSrc: assetUrl('media/master-01-zone-living-area.webp'),
      detailImageAlt:
        'Eye-level interior view of the 01 Superior Living Area featuring an ivory bouclé sofa, round cream travertine coffee table, slim walnut console, and open sightline toward the Bedroom.',
    },
    {
      id: 'bathroom',
      name: 'Bathroom',
      requirement: 'mandatory',
      points: '758,712 802,740 1088,564 1026,536 786,690',
      anchor: { x: 918, y: 644 },
      pinAnchor: { x: 37, y: 65 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'down-left',
      placement: 'Foreground-right · Enclosed travertine bath',
      scope:
        'Private travertine-finished bathroom enclosing a backlit floating vanity, wall-hung toilet, and walk-in glass rain shower.',
      ariaLabel: 'Bathroom — Select Bathroom zone',
      detailImageSrc: assetUrl('media/master-01-zone-bathroom.webp'),
      detailImageAlt:
        'Eye-level interior view of the 01 Superior Bathroom clad in honed cream travertine with a floating vanity, walnut lower shelf, backlit mirror, wall-hung toilet, and walk-in glass rain shower.',
    },
  ],
}
