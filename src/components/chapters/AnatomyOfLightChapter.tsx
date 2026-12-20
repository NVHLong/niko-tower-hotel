import { useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import { useScrollProgress } from '../../hooks/useScrollProgress'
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
  const progress = useScrollProgress(ref)
  const [activeId, setActiveId] = useState<LightScenarioId>('evening')
  const [compareId, setCompareId] = useState<LightScenarioId>('dusk')
  const [splitPercent, setSplitPercent] = useState<number>(50)
  const [isDragging, setIsDragging] = useState(false)

  const frameRef = useRef<HTMLDivElement | null>(null)

  const activeScenario =
    SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[1]
  const compareScenario =
    SCENARIOS.find((s) => s.id === compareId) ?? SCENARIOS[0]

  const watermarkY = (progress - 0.5) * -56

  const handleSelectScenario = (nextId: LightScenarioId) => {
    if (nextId === activeId) return
    setCompareId(activeId)
    setActiveId(nextId)
  }

  const updateSplitFromClientX = (clientX: number) => {
    const el = frameRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0) return
    const pct = ((clientX - rect.left) / rect.width) * 100
    setSplitPercent(Math.max(5, Math.min(95, pct)))
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setIsDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
    updateSplitFromClientX(event.clientX)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    updateSplitFromClientX(event.clientX)
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    setIsDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const handleSliderKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setSplitPercent((v) => Math.max(5, v - 5))
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      setSplitPercent((v) => Math.min(95, v + 5))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setSplitPercent(5)
    } else if (event.key === 'End') {
      event.preventDefault()
      setSplitPercent(95)
    }
  }

  return (
    <section
      id="light"
      ref={ref}
      className="chapter chapter--ambient-amber"
      aria-labelledby="chapter-light-title"
    >
      <span className="chapter__crosshair chapter__crosshair--left" aria-hidden="true">+</span>
      <span className="chapter__crosshair chapter__crosshair--right" aria-hidden="true">+</span>
      <span
        className="chapter__watermark chapter__watermark--right"
        style={{ transform: `translate3d(0, ${watermarkY.toFixed(1)}px, 0)` }}
        aria-hidden="true"
      >
        LIGHT
      </span>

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
            across three nocturnal scenes. Drag the hairline curtain to compare
            illumination temperatures directly across the facade.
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
                onClick={() => handleSelectScenario(scenario.id)}
              >
                {scenario.label}
              </button>
            )
          })}
        </div>

        <div className="light-stage-grid">
          {/* Interactive Drag Split Curtain Frame */}
          <div
            ref={frameRef}
            className="light-frame light-frame--split"
            data-dragging={isDragging ? 'true' : 'false'}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <img
              className="light-frame__img"
              src={EXTERIOR_SRC}
              alt="NIKO Tower exterior elevation under calibrated evening illumination."
              loading="lazy"
              decoding="async"
              draggable={false}
            />

            {/* Left Half Ambient Overlay (Compare Scene) */}
            <span
              className={`light-frame__ambient light-frame__ambient--${compareScenario.id}`}
              data-active="true"
              style={{
                clipPath: `inset(0 ${(100 - splitPercent).toFixed(2)}% 0 0)`,
              }}
              aria-hidden="true"
            />

            {/* Right Half Ambient Overlay (Active Scene) */}
            <span
              className={`light-frame__ambient light-frame__ambient--${activeScenario.id}`}
              data-active="true"
              style={{
                clipPath: `inset(0 0 0 ${splitPercent.toFixed(2)}%)`,
              }}
              aria-hidden="true"
            />

            {/* Subtle Corner Scene Labels */}
            <span
              className="light-split__badge light-split__badge--left"
              aria-hidden="true"
            >
              {compareScenario.label}
            </span>
            <span
              className="light-split__badge light-split__badge--right"
              aria-hidden="true"
            >
              {activeScenario.label}
            </span>

            {/* 1px Champagne Split Curtain Handle (Keyboard + Pointer Accessible) */}
            <div
              className="light-split__handle"
              style={{ left: `${splitPercent.toFixed(2)}%` }}
              role="slider"
              tabIndex={0}
              aria-label={`Compare ${compareScenario.label} and ${activeScenario.label} lighting`}
              aria-valuemin={5}
              aria-valuemax={95}
              aria-valuenow={Math.round(splitPercent)}
              onKeyDown={handleSliderKeyDown}
            >
              <span className="light-split__line" aria-hidden="true" />
              <span className="light-split__knob" aria-hidden="true">
                &harr;
              </span>
            </div>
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
