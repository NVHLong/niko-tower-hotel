import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import { useScrollProgress } from '../../hooks/useScrollProgress'

interface HospitalityPillar {
  readonly index: string
  readonly title: string
  readonly copy: string
}

const PILLARS: readonly HospitalityPillar[] = [
  {
    index: '01',
    title: 'Arrival & Threshold',
    copy: 'Every transition—from street canopy to private foyer—is paced to shed urban urgency through hushed stone volumes and warm indirect illumination.',
  },
  {
    index: '02',
    title: 'Acoustic Calm',
    copy: 'Layered timber fluting, upholstered lounge planes, and enclosed bath thresholds work together to create an unhurried acoustic hush above the skyline.',
  },
  {
    index: '03',
    title: 'Curved Loggia Living',
    copy: 'Sweeping corner slab geometry and chamfered glazing open diagonal sightlines across the night horizon while framing sheltered greenery along the facade.',
  },
  {
    index: '04',
    title: 'Private Sanctuary',
    copy: 'Clear spatial choreography separates entry, central lounge, travertine bath, and sleeping alcove—offering residential poise with attentive, invisible care.',
  },
]

export function QuietHospitalityChapter() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>()
  const progress = useScrollProgress(ref)
  const watermarkY = (progress - 0.5) * -52

  return (
    <section
      id="hospitality"
      ref={ref}
      className="chapter chapter--ambient-slate"
      aria-labelledby="chapter-hospitality-title"
    >
      <span className="chapter__crosshair chapter__crosshair--left" aria-hidden="true">+</span>
      <span className="chapter__crosshair chapter__crosshair--right" aria-hidden="true">+</span>
      <span
        className="chapter__watermark chapter__watermark--left"
        style={{ transform: `translate3d(0, ${watermarkY.toFixed(1)}px, 0)` }}
        aria-hidden="true"
      >
        QUIET
      </span>

      <div
        className="chapter__inner"
        data-revealed={isVisible ? 'true' : 'false'}
      >
        <header className="chapter__header">
          <p className="chapter__eyebrow">Chapter 04 &middot; Ethos</p>
          <h2 id="chapter-hospitality-title" className="chapter__title">
            Quiet Hospitality
          </h2>
          <p className="chapter__lead">
            Designed around restraint rather than spectacle—four spatial
            principles shape the rhythm of a stay at NIKO Tower.
          </p>
        </header>

        <div className="hospitality-grid">
          {PILLARS.map((pillar, idx) => (
            <article key={pillar.index} className="hospitality-pillar">
              <span className="hospitality-pillar__num">{pillar.index}</span>
              <h3 className="hospitality-pillar__title">
                <span className="mask-reveal">
                  <span
                    className="mask-reveal__text"
                    data-revealed={isVisible ? 'true' : 'false'}
                    style={{ transitionDelay: `${idx * 110}ms` }}
                  >
                    {pillar.title}
                  </span>
                </span>
              </h3>
              <p className="hospitality-pillar__copy">{pillar.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
