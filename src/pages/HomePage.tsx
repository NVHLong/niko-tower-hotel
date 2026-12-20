import { ArchitecturalBackdrop } from '../components/ArchitecturalBackdrop'
import { AltitudeTimelineChapter } from '../components/chapters/AltitudeTimelineChapter'
import { AnatomyOfLightChapter } from '../components/chapters/AnatomyOfLightChapter'
import { MaterialAtelierChapter } from '../components/chapters/MaterialAtelierChapter'
import { MonolithColophon } from '../components/chapters/MonolithColophon'
import { QuietHospitalityChapter } from '../components/chapters/QuietHospitalityChapter'
import '../components/chapters/EditorialChapters.css'
import { OpeningCinematic } from '../components/OpeningCinematic'
import { SpatialHeroExplorer } from '../components/SpatialHeroExplorer'
import { NIKO_BUILDING_PROTOTYPE } from '../data/buildingPrototype'
import { MASTER_01_SUPERIOR } from '../data/masterFloors'
import type { MasterFloorOverviewConfig } from '../types/floor'

const MASTER_FLOOR_REGISTRY: Readonly<Record<string, MasterFloorOverviewConfig>> =
  {
    'master-01': MASTER_01_SUPERIOR,
  }

export function HomePage() {
  return (
    <main className="app-shell">
      <OpeningCinematic />

      <SpatialHeroExplorer
        config={NIKO_BUILDING_PROTOTYPE}
        floorRegistry={MASTER_FLOOR_REGISTRY}
      />

      <div className="editorial-chapters">
        <ArchitecturalBackdrop />
        <AltitudeTimelineChapter
          config={NIKO_BUILDING_PROTOTYPE}
          floorRegistry={MASTER_FLOOR_REGISTRY}
        />
        <MaterialAtelierChapter />
        <AnatomyOfLightChapter />
        <QuietHospitalityChapter />
        <MonolithColophon />
      </div>
    </main>
  )
}
