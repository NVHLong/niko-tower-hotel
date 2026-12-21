import { useState } from 'react'
import { useBooking } from '../../context/BookingContext'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import { useScrollProgress } from '../../hooks/useScrollProgress'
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
  const progress = useScrollProgress(ref)

  // Present levels sequentially from 01 -> 05 along the vertical altitude spine
  const orderedBands = [...config.bands].reverse()
  const [previewMasterId, setPreviewMasterId] = useState<string>(
    orderedBands[0]?.masterFloorId ?? 'master-01',
  )

  const spineScale = Math.max(0.08, Math.min(1, progress * 1.35))
  const watermarkY = (progress - 0.5) * -56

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
      className="chapter chapter--ambient-amber"
      aria-labelledby="chapter-altitude-title"
    >
      <span className="chapter__crosshair chapter__crosshair--left" aria-hidden="true">+</span>
      <span className="chapter__crosshair chapter__crosshair--right" aria-hidden="true">+</span>
      <span
        className="chapter__watermark chapter__watermark--right"
        style={{ transform: `translate3d(0, ${watermarkY.toFixed(1)}px, 0)` }}
        aria-hidden="true"
      >
        ALTITUDE
      </span>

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
            Select any residence tier to inspect its spatial floorplan directly
            inside the tower elevation.
          </p>
        </header>

        <div className="altitude-layout">
          <div className="altitude-timeline" role="list">
            <span className="altitude-timeline__track" aria-hidden="true">
              <span
                className="altitude-timeline__spine"
                style={{ transform: `scaleY(${spineScale.toFixed(4)})` }}
              />
            </span>

            {orderedBands.map((band) => {
              const isAvailable =
                band.status === 'available' &&
                Boolean(floorRegistry[band.masterFloorId])
              const floorDetail = floorRegistry[band.masterFloorId]
              const isPreviewed = previewMasterId === band.masterFloorId

              return (
                <article
                  key={band.id}
                  className="altitude-node"
                  data-status={isAvailable ? 'available' : 'coming-soon'}
                  data-previewed={isPreviewed ? 'true' : 'false'}
                  role="listitem"
                  onMouseEnter={() => setPreviewMasterId(band.masterFloorId)}
                  onFocus={() => setPreviewMasterId(band.masterFloorId)}
                >
                  <span className="altitude-node__marker" aria-hidden="true" />
                  <span className="altitude-node__code">{band.code}</span>

                  <div className="altitude-node__body">
                    <h3 className="altitude-node__name">{band.category}</h3>
                    <p className="altitude-node__meta">{band.identityCue}</p>
                    {floorDetail ? (
                      <p className="altitude-node__zones">
                        {floorDetail.zones.length > 0
                          ? floorDetail.zones
                              .map((zone) => zone.name)
                              .join(' · ')
                          : 'Sky Terrace · Spatial Overview'}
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

          {/* Sticky Architectural Preview Column (Desktop >1024px) */}
          <aside
            className="altitude-preview"
            aria-label="Selected elevation preview"
          >
            <div className="altitude-preview__stage">
              {orderedBands.map((band) => {
                const floorDetail = floorRegistry[band.masterFloorId]
                const isActive = previewMasterId === band.masterFloorId
                return (
                  <div
                    key={`preview-${band.id}`}
                    className="altitude-preview__card"
                    data-active={isActive ? 'true' : 'false'}
                    aria-hidden={!isActive}
                  >
                    {floorDetail ? (
                      <>
                        <div className="altitude-preview__media">
                          <img
                            className="altitude-preview__img"
                            src={floorDetail.overviewImageSrc}
                            alt={floorDetail.overviewImageAlt}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="altitude-preview__meta">
                          <span className="altitude-preview__eyebrow">
                            Residence {band.code} &middot; {band.category}
                          </span>
                          <p className="altitude-preview__cue">
                            {floorDetail.designDirection}
                          </p>
                          <button
                            type="button"
                            className="altitude-node__cta"
                            tabIndex={isActive ? 0 : -1}
                            onClick={() =>
                              handleExploreFloor(band.masterFloorId)
                            }
                          >
                            Enter Spatial Floorplan &rarr;
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="altitude-preview__placeholder">
                        <span className="altitude-preview__big-num">
                          {band.code}
                        </span>
                        <span className="altitude-preview__eyebrow">
                          {band.category}
                        </span>
                        <p className="altitude-preview__cue">
                          {band.identityCue}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
