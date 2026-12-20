import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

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

  return (
    <section
      id="hospitality"
      ref={ref}
      className="chapter"
      aria-labelledby="chapter-hospitality-title"
    >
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
          {PILLARS.map((pillar) => (
            <article key={pillar.index} className="hospitality-pillar">
              <span className="hospitality-pillar__num">{pillar.index}</span>
              <h3 className="hospitality-pillar__title">{pillar.title}</h3>
              <p className="hospitality-pillar__copy">{pillar.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
