import { useBooking } from '../../context/BookingContext'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import type { BuildingExplorerConfig } from '../../types/building'
import type { MasterFloorOverviewConfig } from '../../types/floor'

export interface AltitudeTimelineChapterProps {
  readonly config: BuildingExplorerConfig
  readonly floorRegistry: Readonly<Record<string, MasterFloorOverviewConfig>>
}

export function AltitudeTimelineChapter({
  config,
  floorRegistry,
}: AltitudeTimelineChapterProps) {
  const { selectFloor } = useBooking()
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>()

  // Present levels sequentially from 01 -> 05 along the vertical altitude spine
  const orderedBands = [...config.bands].reverse()

  const handleExploreFloor = (masterFloorId: string) => {
    const heroEl = document.getElementById('the-tower')
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    selectFloor(masterFloorId)
  }

  return (
    <section
      id="suites"
      ref={ref}
      className="chapter"
      aria-labelledby="chapter-altitude-title"
    >
      <div
        className="chapter__inner"
        data-revealed={isVisible ? 'true' : 'false'}
      >
        <header className="chapter__header">
          <p className="chapter__eyebrow">Chapter 01 &middot; The Residences</p>
          <h2 id="chapter-altitude-title" className="chapter__title">
            Vertical Altitude Timeline
          </h2>
          <p className="chapter__lead">
            Five distinct architectural tiers rise within the curved monolith.
            Explore the completed 01 Superior spatial floorplan directly inside
            the tower elevation.
          </p>
        </header>

        <div className="altitude-timeline" role="list">
          {orderedBands.map((band) => {
            const isAvailable =
              band.status === 'available' &&
              Boolean(floorRegistry[band.masterFloorId])
            const floorDetail = floorRegistry[band.masterFloorId]

            return (
              <article
                key={band.id}
                className="altitude-node"
                data-status={isAvailable ? 'available' : 'coming-soon'}
                role="listitem"
              >
                <span className="altitude-node__marker" aria-hidden="true" />
                <span className="altitude-node__code">{band.code}</span>

                <div className="altitude-node__body">
                  <h3 className="altitude-node__name">{band.category}</h3>
                  <p className="altitude-node__meta">{band.identityCue}</p>
                  {floorDetail ? (
                    <p className="altitude-node__zones">
                      {floorDetail.zones.map((zone) => zone.name).join(' · ')}
                    </p>
                  ) : null}
                </div>

                {isAvailable ? (
                  <button
                    type="button"
                    className="altitude-node__cta"
                    onClick={() => handleExploreFloor(band.masterFloorId)}
                  >
                    Explore Suite {band.code} &rarr;
                  </button>
                ) : (
                  <span className="altitude-node__status">
                    Private Preview Soon
                  </span>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
