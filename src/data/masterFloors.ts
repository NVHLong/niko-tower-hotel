import type { MasterFloorOverviewConfig } from '../types/floor'
import { assetUrl } from '../utils/assetUrl'

/**
 * Calibrated Master 01 — Superior Floor Overview configuration.
 *
 * Coordinates are locked 1:1 to MASTER_01_SUPERIOR_VB.webp (1600 x 900)
 * and MASTER_01_SUPERIOR_HOTSPOTS.svg (Task 08C-2.7).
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

export const MASTER_02_DELUXE: MasterFloorOverviewConfig = {
  id: 'master-02',
  code: '02',
  title: 'Deluxe Suite',
  category: 'Deluxe',
  designDirection: 'Open-Plan Lounge Suite',
  overviewImageSrc: assetUrl('media/master-02-overview.webp'),
  overviewImageAlt:
    'Architectural isometric cutaway overview of the 02 Deluxe Open-Plan Lounge Suite featuring an expanded L-shaped lounge, window reading nook, furnished balcony loggia, and double-vanity travertine bathroom.',
  viewBoxWidth: 1600,
  viewBoxHeight: 900,
  zones: [
    {
      id: 'bedroom',
      name: 'Bedroom',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 1056, y: 306 },
      pinAnchor: { x: 66, y: 34 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'up-right',
      placement: 'Upper-right sanctuary · Furnished balcony loggia',
      scope:
        'Expanded sleeping suite framed by a curved fluted dark walnut headboard wall, opening via sliding glass doors onto a furnished recessed loggia overlooking the nighttime skyline.',
      ariaLabel: 'Bedroom — Select 02 Deluxe Bedroom zone',
      detailImageSrc: assetUrl('media/master-02-zone-bedroom.webp'),
      detailImageAlt:
        'Eye-level interior view of the 02 Deluxe Bedroom with curved fluted dark walnut headboard wall, king bed, and sliding glass doors leading to a furnished balcony loggia.',
    },
    {
      id: 'living-area',
      name: 'Living Area',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 832, y: 441 },
      pinAnchor: { x: 52, y: 49 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'up-left',
      placement: 'Open-plan central lounge · Window reading nook',
      scope:
        'Generous open-plan lounge anchored by a curved L-shaped ivory bouclé sofa, sculptural oval travertine coffee table, extended walnut credenza, and window-side reading armchairs beside arched facade glazing.',
      ariaLabel: 'Living Area — Select 02 Deluxe Living Area zone',
      detailImageSrc: assetUrl('media/master-02-zone-living-area.webp'),
      detailImageAlt:
        'Eye-level interior view of the 02 Deluxe Open-Plan Living Area with curved L-shaped bouclé sofa, oval travertine table, walnut credenza, and twin reading armchairs beside arched glazing.',
    },
    {
      id: 'bathroom',
      name: 'Bathroom',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 592, y: 594 },
      pinAnchor: { x: 37, y: 66 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'down-left',
      placement: 'Foreground-left · Double-vanity travertine bath',
      scope:
        'Upgraded honed cream travertine bath suite featuring a floating double vanity with twin brushed brass faucets, continuous walnut towel shelf, wide backlit mirror, and walk-in glass rain shower.',
      ariaLabel: 'Bathroom — Select 02 Deluxe Bathroom zone',
      detailImageSrc: assetUrl('media/master-02-zone-bathroom.webp'),
      detailImageAlt:
        'Eye-level interior view of the 02 Deluxe Bathroom in honed cream travertine with floating double vanity, wide backlit mirror, brushed brass fixtures, and frameless walk-in rain shower.',
    },
  ],
}

export const MASTER_03_EXECUTIVE: MasterFloorOverviewConfig = {
  id: 'master-03',
  code: '03',
  title: 'Executive Suite',
  category: 'Executive',
  designDirection: 'Corner Panorama Suite',
  overviewImageSrc: assetUrl('media/master-03-overview.webp'),
  overviewImageAlt:
    'Architectural isometric cutaway overview of the 03 Executive Corner Panorama Suite featuring a 4-seat dining alcove, recessed wine cabinet, window daybed, semi-open dressing wardrobe, and freestanding tub beside arched glazing.',
  viewBoxWidth: 1600,
  viewBoxHeight: 900,
  zones: [
    {
      id: 'bedroom',
      name: 'Bedroom',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 1072, y: 315 },
      pinAnchor: { x: 67, y: 35 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'up-right',
      placement: 'Curved panoramic corner · Window daybed & wardrobe',
      scope:
        'Corner master bedroom pairing a curved fluted dark walnut headboard with a semi-open backlit walnut dressing wardrobe and a built-in ivory daybed along the curved panoramic facade.',
      ariaLabel: 'Bedroom — Select 03 Executive Bedroom zone',
      detailImageSrc: assetUrl('media/master-03-zone-bedroom.webp'),
      detailImageAlt:
        'Eye-level interior view of the 03 Executive Bedroom with curved fluted walnut headboard, semi-open walnut dressing wardrobe, and curved panoramic window daybed.',
    },
    {
      id: 'living-area',
      name: 'Living Area',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 848, y: 423 },
      pinAnchor: { x: 53, y: 47 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'up-left',
      placement: 'Executive lounge · 4-seat dining & wine alcove',
      scope:
        'Expanded executive living salon combining curved bouclé lounge seating with a dedicated 4-seat honed travertine dining alcove and a recessed backlit walnut wine & tea cabinet.',
      ariaLabel: 'Living Area — Select 03 Executive Living Area zone',
      detailImageSrc: assetUrl('media/master-03-zone-living-area.webp'),
      detailImageAlt:
        'Eye-level interior view of the 03 Executive Living Area showing the 4-seat travertine dining alcove, backlit walnut wine cabinet, bouclé lounge seating, and arched facade windows.',
    },
    {
      id: 'bathroom',
      name: 'Bathroom',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 608, y: 612 },
      pinAnchor: { x: 38, y: 68 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'down-left',
      placement: 'Panoramic window bath · Freestanding soaking tub',
      scope:
        'Honed travertine corner bath sanctuary featuring a sculpted freestanding oval soaking tub set beside arched panoramic glazing, double travertine vanity, and separate walk-in rain shower.',
      ariaLabel: 'Bathroom — Select 03 Executive Bathroom zone',
      detailImageSrc: assetUrl('media/master-03-zone-bathroom.webp'),
      detailImageAlt:
        'Eye-level interior view of the 03 Executive Bathroom featuring a freestanding oval soaking tub beside arched panoramic night windows, double travertine vanity, and glass rain shower.',
    },
  ],
}

export const MASTER_04_PREMIUM: MasterFloorOverviewConfig = {
  id: 'master-04',
  code: '04',
  title: 'Premium Suite',
  category: 'Premium Suite',
  designDirection: 'Dual-Zone Corner Suite',
  overviewImageSrc: assetUrl('media/master-04-overview.webp'),
  overviewImageAlt:
    'Architectural isometric cutaway overview of the 04 Premium Dual-Zone Corner Suite featuring an L-shaped dual-facade living and bar wing, sliding fluted walnut slat screen, master bedroom wing, and balcony spa bathroom.',
  viewBoxWidth: 1600,
  viewBoxHeight: 900,
  zones: [
    {
      id: 'bedroom',
      name: 'Bedroom',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 1072, y: 315 },
      pinAnchor: { x: 67, y: 35 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'up-right',
      placement: 'Private sleeping wing · Walk-in closet & river view',
      scope:
        'Secluded master wing behind a sliding vertical fluted walnut slat screen, complete with a full walk-in walnut dressing closet, curved headboard wall, and curved panoramic daybed.',
      ariaLabel: 'Bedroom — Select 04 Premium Suite Bedroom zone',
      detailImageSrc: assetUrl('media/master-04-zone-bedroom.webp'),
      detailImageAlt:
        'Eye-level interior view of the 04 Premium Suite Bedroom with sliding walnut slat screen, walk-in walnut dressing closet, curved headboard, and curved arched window overlooking the river.',
    },
    {
      id: 'living-area',
      name: 'Living Area',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 592, y: 504 },
      pinAnchor: { x: 37, y: 56 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'down-left',
      placement: 'Dual-facade L-wing · Travertine bar island',
      scope:
        'Expansive corner living wing wrapped by two arched glass facades, featuring a modular ivory bouclé sectional, monolithic honed travertine bar island with 3 walnut stools, and sliding walnut slat partition.',
      ariaLabel: 'Living Area — Select 04 Premium Suite Living Area zone',
      detailImageSrc: assetUrl('media/master-04-zone-living-area.webp'),
      detailImageAlt:
        'Eye-level interior view of the 04 Premium Suite Living Area with dual arched panoramic windows, monolithic travertine bar island, fluted walnut TV wall, and sliding slat partition.',
    },
    {
      id: 'bathroom',
      name: 'Bathroom',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 992, y: 513 },
      pinAnchor: { x: 62, y: 57 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'down-right',
      placement: 'Balcony spa suite · Soaking tub & rain shower',
      scope:
        'Resort-caliber travertine spa bathroom featuring a freestanding oval soaking tub facing a planted greenery balcony alcove, double floating vanity with brass sconces, and separate frameless rain shower.',
      ariaLabel: 'Bathroom — Select 04 Premium Suite Bathroom zone',
      detailImageSrc: assetUrl('media/master-04-zone-bathroom.webp'),
      detailImageAlt:
        'Eye-level interior view of the 04 Premium Suite Spa Bathroom with freestanding tub beside arched greenery balcony doors, double travertine vanity, and frameless walk-in glass rain shower.',
    },
  ],
}

export const MASTER_05_SIGNATURE: MasterFloorOverviewConfig = {
  id: 'master-05',
  code: '05',
  title: 'Signature Suite',
  category: 'Signature Suite',
  designDirection: 'Sky Penthouse Residence',
  overviewImageSrc: assetUrl('media/master-05-overview.webp'),
  overviewImageAlt:
    'Architectural isometric cutaway overview of the 05 Signature Suite Sky Penthouse Residence opening onto a palm-landscaped sky terrace with an illuminated champagne-gold slatted pergola canopy.',
  viewBoxWidth: 1600,
  viewBoxHeight: 900,
  zones: [
    {
      id: 'bedroom',
      name: 'Bedroom',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 1072, y: 306 },
      pinAnchor: { x: 67, y: 34 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'up-right',
      placement: 'Crown master wing · Pergola terrace & dressing gallery',
      scope:
        'Flagship master bedroom featuring a curved fluted dark walnut headboard with fine brass inlays, cove-lit ceiling, walk-in backlit walnut dressing gallery, and sliding glass doors opening onto the pergola-shaded outdoor terrace lounge.',
      ariaLabel: 'Bedroom — Select 05 Signature Suite Bedroom zone',
      detailImageSrc: assetUrl('media/master-05-zone-bedroom.webp'),
      detailImageAlt:
        'Eye-level interior view of the 05 Signature Suite Bedroom with curved fluted dark walnut headboard, brass inlays, walk-in walnut dressing gallery, and sliding glass doors opening onto the illuminated pergola sky terrace.',
    },
    {
      id: 'living-area',
      name: 'Living Area',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 592, y: 522 },
      pinAnchor: { x: 37, y: 58 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'down-left',
      placement: 'Penthouse salon · Bar, formal dining & palm terrace',
      scope:
        'Expansive penthouse salon uniting a fluted dark walnut media wall, modular ivory bouclé sectional, oval travertine coffee table, monolithic travertine bar island, and formal dining table beside floor-to-ceiling doors to the palm-lined pergola terrace.',
      ariaLabel: 'Living Area — Select 05 Signature Suite Living Area zone',
      detailImageSrc: assetUrl('media/master-05-zone-living-area.webp'),
      detailImageAlt:
        'Eye-level interior view of the 05 Signature Suite Living Area featuring a fluted walnut TV wall, modular bouclé sectional, travertine bar island, formal dining table, and sliding glass doors to the arched pergola terrace with sun loungers and palms.',
    },
    {
      id: 'bathroom',
      name: 'Bathroom',
      requirement: 'mandatory',
      points: '',
      anchor: { x: 976, y: 522 },
      pinAnchor: { x: 61, y: 58 }, // CHECK LIVE ALIGNMENT (±1-2%)
      pinLabelDirection: 'down-right',
      placement: 'Resort spa sanctuary · Monolithic stone tub & terrace',
      scope:
        'Open resort-style travertine spa bath anchored by a sculpted monolithic stone soaking tub facing floor-to-ceiling sliding doors to the palm and sun-lounger deck, paired with a floating double vanity and frameless glass rain shower.',
      ariaLabel: 'Bathroom — Select 05 Signature Suite Bathroom zone',
      detailImageSrc: assetUrl('media/master-05-zone-bathroom.webp'),
      detailImageAlt:
        'Eye-level interior view of the 05 Signature Suite Spa Bathroom with a sculpted honed travertine freestanding soaking tub overlooking the palm sky terrace, floating double vanity with backlit mirror, and frameless walk-in glass rain shower.',
    },
  ],
}

export const MASTER_FLOOR_REGISTRY: Readonly<
  Record<string, MasterFloorOverviewConfig>
> = {
  'master-01': MASTER_01_SUPERIOR,
  'master-02': MASTER_02_DELUXE,
  'master-03': MASTER_03_EXECUTIVE,
  'master-04': MASTER_04_PREMIUM,
  'master-05': MASTER_05_SIGNATURE,
}
