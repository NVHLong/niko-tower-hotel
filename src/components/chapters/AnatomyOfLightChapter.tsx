import { useState } from 'react'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import { assetUrl } from '../../utils/assetUrl'

type LightScenarioId = 'dusk' | 'evening' | 'midnight'

interface LightScenario {
  readonly id: LightScenarioId
  readonly label: string
  readonly kelvin: string
  readonly heading: string
  readonly copy: string
}

const SCENARIOS: readonly LightScenario[] = [
  {
    id: 'dusk',
    label: 'Dusk',
    kelvin: 'Twilight Transition · Exterior & Glazing',
    heading: 'Blue-Hour Equilibrium',
    copy: 'As sky luminance drops, concealed slab-edge uplighting balances cool twilight against the curved corner balconies so the tower reads as a weightless lantern.',
  },
  {
    id: 'evening',
    label: 'Evening 2700K',
    kelvin: 'Warm Architectural Grazing · 2700K',
    heading: 'Sculpted Warmth on Stone & Timber',
    copy: 'Indirect 2700K coves graze across fluted dark walnut and honed travertine, revealing surface depth while keeping direct sightlines completely glare-free.',
  },
  {
    id: 'midnight',
    label: 'Midnight',
    kelvin: 'Nocturnal Quiet · Low-Level Wash',
    heading: 'Hushed Skyline Sanctuary',
    copy: 'Late-evening scenes dim to low-threshold floor washes and perimeter halos, letting the nocturnal city horizon beyond the chamfered glazing take focus.',
  },
]

const EXTERIOR_SRC = assetUrl('media/exterior-floor-selector.webp')
const BEDROOM_SRC = assetUrl('media/master-01-zone-bedroom.webp')

export function AnatomyOfLightChapter() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>()
  const [activeId, setActiveId] = useState<LightScenarioId>('evening')

  const activeScenario =
    SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[1]

  return (
    <section
      id="light"
      ref={ref}
      className="chapter"
      aria-labelledby="chapter-light-title"
    >
      <div
        className="chapter__inner"
        data-revealed={isVisible ? 'true' : 'false'}
      >
        <header className="chapter__header">
          <p className="chapter__eyebrow">Chapter 03 &middot; Illumination</p>
          <h2 id="chapter-light-title" className="chapter__title">
            Anatomy of Light
          </h2>
          <p className="chapter__lead">
            Architectural lighting is treated as a quiet fourth material—tuned
            across three nocturnal scenes to sculpt curved balconies and warm
            interior planes.
          </p>
        </header>

        <div
          className="light-controls"
          role="group"
          aria-label="Lighting scenarios"
        >
          {SCENARIOS.map((scenario) => {
            const isActive = scenario.id === activeId
            return (
              <button
                key={scenario.id}
                type="button"
                className="light-tab"
                data-active={isActive ? 'true' : 'false'}
                aria-pressed={isActive}
                onClick={() => setActiveId(scenario.id)}
              >
                {scenario.label}
              </button>
            )
          })}
        </div>

        <div className="light-stage-grid">
          <div className="light-frame">
            <img
              className="light-frame__img"
              src={EXTERIOR_SRC}
              alt="NIKO Tower exterior elevation under calibrated evening illumination."
              loading="lazy"
              decoding="async"
            />
            <span
              className="light-frame__ambient light-frame__ambient--dusk"
              data-active={activeId === 'dusk' ? 'true' : 'false'}
              aria-hidden="true"
            />
            <span
              className="light-frame__ambient light-frame__ambient--evening"
              data-active={activeId === 'evening' ? 'true' : 'false'}
              aria-hidden="true"
            />
            <span
              className="light-frame__ambient light-frame__ambient--midnight"
              data-active={activeId === 'midnight' ? 'true' : 'false'}
              aria-hidden="true"
            />
          </div>

          <div className="light-note" aria-live="polite">
            <div>
              <span className="light-note__kelvin">{activeScenario.kelvin}</span>
              <h3 className="light-note__heading">{activeScenario.heading}</h3>
              <p className="light-note__copy">{activeScenario.copy}</p>
            </div>

            <div className="light-note__inset">
              <img
                className="light-frame__img"
                src={BEDROOM_SRC}
                alt="01 Superior Bedroom interior showing warm indirect headboard grazing."
                loading="lazy"
                decoding="async"
              />
              <span
                className="light-frame__ambient light-frame__ambient--dusk"
                data-active={activeId === 'dusk' ? 'true' : 'false'}
                aria-hidden="true"
              />
              <span
                className="light-frame__ambient light-frame__ambient--evening"
                data-active={activeId === 'evening' ? 'true' : 'false'}
                aria-hidden="true"
              />
              <span
                className="light-frame__ambient light-frame__ambient--midnight"
                data-active={activeId === 'midnight' ? 'true' : 'false'}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
