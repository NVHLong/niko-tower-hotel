import { useCallback, useEffect, useRef, useState } from 'react'
import { BuildingExplorer } from '../components/BuildingExplorer'
import { FloorOverviewExplorer } from '../components/FloorOverviewExplorer'
import { NIKO_BUILDING_PROTOTYPE } from '../data/buildingPrototype'
import { MASTER_01_SUPERIOR } from '../data/masterFloors'
import type { BuildingFloorBand } from '../types/building'
import type { MasterFloorOverviewConfig } from '../types/floor'

type ExperienceScreen = 'building' | 'floor'

const MASTER_FLOOR_REGISTRY: Readonly<Record<string, MasterFloorOverviewConfig>> =
  {
    'master-01': MASTER_01_SUPERIOR,
  }

export function HomePage() {
  const [activeScreen, setActiveScreen] =
    useState<ExperienceScreen>('building')
  const [selectedMasterId, setSelectedMasterId] = useState<string | null>(null)
  const [isTransitioningToFloor, setIsTransitioningToFloor] = useState(false)
  const [buildingFocusRestoreTick, setBuildingFocusRestoreTick] = useState(0)
  const transitionTimerRef = useRef<number | null>(null)

  const clearPendingTransition = () => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current)
      transitionTimerRef.current = null
    }
  }

  useEffect(() => {
    return () => clearPendingTransition()
  }, [])

  const handleSelectMasterFloor = useCallback((band: BuildingFloorBand) => {
    if (band.status !== 'available') return
    if (!MASTER_FLOOR_REGISTRY[band.masterFloorId]) return

    clearPendingTransition()
    setSelectedMasterId(band.masterFloorId)
    setIsTransitioningToFloor(true)

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const delayMs = prefersReducedMotion ? 110 : 320
    transitionTimerRef.current = window.setTimeout(() => {
      setActiveScreen('floor')
      setIsTransitioningToFloor(false)
      transitionTimerRef.current = null
    }, delayMs)
  }, [])

  const handleBackToBuilding = useCallback(() => {
    clearPendingTransition()
    setIsTransitioningToFloor(false)
    setActiveScreen('building')
    setBuildingFocusRestoreTick((tick) => tick + 1)
  }, [])

  const activeMasterFloor =
    (selectedMasterId && MASTER_FLOOR_REGISTRY[selectedMasterId]) ||
    MASTER_01_SUPERIOR

  return (
    <main className="app-shell" data-active-screen={activeScreen}>
      {activeScreen === 'building' ? (
        <BuildingExplorer
          config={NIKO_BUILDING_PROTOTYPE}
          selectedMasterId={selectedMasterId}
          isTransitioningOut={isTransitioningToFloor}
          focusRestoreTick={buildingFocusRestoreTick}
          onSelectMasterFloor={handleSelectMasterFloor}
        />
      ) : (
        <div className="floor-screen-enter">
          <FloorOverviewExplorer
            floor={activeMasterFloor}
            onBackToBuilding={handleBackToBuilding}
          />
        </div>
      )}
    </main>
  )
}
