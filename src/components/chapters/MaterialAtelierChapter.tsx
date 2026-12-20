import { useState } from 'react'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { assetUrl } from '../../utils/assetUrl'

interface MaterialSpec {
  readonly id: string
  readonly name: string
  readonly origin: string
  readonly swatchClass: string
  readonly imageSrc: string
  readonly imageAlt: string
  readonly architecturalNote: string
}

const MATERIALS: readonly MaterialSpec[] = [
  {
    id: 'champagne-brass',
    name: 'Champagne Brass',
    origin: 'Facade & Hardware Trim',
    swatchClass: 'material-card__swatch--brass',
    imageSrc: assetUrl('media/master-01-zone-bedroom.webp'),
    imageAlt:
      'Champagne brass accents framing warm architectural lighting inside 01 Superior Bedroom.',
    architecturalNote:
      'Brushed warm champagne metal (#C9A96E) traces slab fascias, luminaire edges, and tactile door hardware—catching low evening light without mirror glare.',
  },
  {
    id: 'honed-travertine',
    name: 'Honed Travertine',
    origin: 'Bath & Coffee Table',
    swatchClass: 'material-card__swatch--travertine',
    imageSrc: assetUrl('media/master-01-zone-bathroom.webp'),
    imageAlt:
      'Honed cream travertine cladding and floating vanity in 01 Superior Bathroom.',
    architecturalNote:
      'Matte-honed cream travertine slabs line the enclosed bath sanctuary and lounge stone surfaces, preserving mineral pores and quiet tonal warmth.',
  },
  {
    id: 'fluted-walnut',
    name: 'Fluted Dark Walnut',
    origin: 'Headboard & Millwork',
    swatchClass: 'material-card__swatch--walnut',
    imageSrc: assetUrl('media/master-01-zone-bedroom.webp'),
    imageAlt:
      'Vertical fluted dark walnut headboard wall inside 01 Superior Bedroom.',
    architecturalNote:
      'Vertical fluted walnut panelling anchors the sleeping wall, introducing rhythmic shadow lines and natural acoustic softening.',
  },
  {
    id: 'light-oak',
    name: 'Light Oak Plank',
    origin: 'Continuous Floor Plane',
    swatchClass: 'material-card__swatch--oak',
    imageSrc: assetUrl('media/master-01-zone-living-area.webp'),
    imageAlt:
      'Warm light oak flooring extending across the 01 Superior Living Area.',
    architecturalNote:
      'Wide matte-finished oak planks run uninterrupted from lounge to panoramic corner glazing, visually unifying the suite floorplate.',
  },
  {
    id: 'warm-boucle',
    name: 'Warm Bouclé',
    origin: 'Lounge Upholstery',
    swatchClass: 'material-card__swatch--boucle',
    imageSrc: assetUrl('media/master-01-zone-living-area.webp'),
    imageAlt:
      'Ivory bouclé sofa and travertine coffee table in 01 Superior Living Area.',
    architecturalNote:
      'Looped ivory bouclé upholstery softens the rectilinear millwork with tactile comfort and muted light diffusion.',
  },
  {
    id: 'lush-foliage',
    name: 'Lush Foliage',
    origin: 'Receding Loggia Bays',
    swatchClass: 'material-card__swatch--foliage',
    imageSrc: assetUrl('media/exterior-floor-selector.webp'),
    imageAlt:
      'Hanging greenery integrated into the receding right facade bays of NIKO Tower.',
    architecturalNote:
      'Layered cascading greenery occupies the recessed exterior bays, tempering the night-lit stone silhouette with living vertical texture.',
  },
]

export function MaterialAtelierChapter() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>()
  const progress = useScrollProgress(ref)
  const [selectedId, setSelectedId] = useState<string>(MATERIALS[0].id)

  const activeMaterial =
    MATERIALS.find((item) => item.id === selectedId) ?? MATERIALS[0]

  const innerParallaxY = (progress - 0.5) * -36 // ±18px
  const watermarkY = (progress - 0.5) * -60

  return (
    <section
      id="materials"
      ref={ref}
      className="chapter chapter--ambient-slate"
      aria-labelledby="chapter-materials-title"
    >
      <span className="chapter__crosshair chapter__crosshair--left" aria-hidden="true">+</span>
      <span className="chapter__crosshair chapter__crosshair--right" aria-hidden="true">+</span>
      <span
        className="chapter__watermark chapter__watermark--left"
        style={{ transform: `translate3d(0, ${watermarkY.toFixed(1)}px, 0)` }}
        aria-hidden="true"
      >
        ATELIER
      </span>

      <div
        className="chapter__inner"
        data-revealed={isVisible ? 'true' : 'false'}
      >
        <header className="chapter__header">
          <p className="chapter__eyebrow">Chapter 02 &middot; Tactile Palette</p>
          <h2 id="chapter-materials-title" className="chapter__title">
            Material Atelier
          </h2>
          <p className="chapter__lead">
            Every surface across the tower facade and 01 Superior suite is
            chosen for how it ages under warm indirect light—honest stone,
            fluted timber, woven cloth, and brushed champagne brass.
          </p>
        </header>

        <div className="material-atelier">
          <div className="material-showcase">
            <div
              className="material-showcase__frame"
              data-revealed={isVisible ? 'true' : 'false'}
            >
              <div
                className="material-showcase__parallax"
                style={{
                  transform: `translate3d(0, ${innerParallaxY.toFixed(1)}px, 0) scale(1.08)`,
                }}
              >
                {MATERIALS.map((mat) => (
                  <img
                    key={mat.id}
                    className="material-showcase__img"
                    src={mat.imageSrc}
                    alt={mat.imageAlt}
                    data-active={
                      mat.id === activeMaterial.id ? 'true' : 'false'
                    }
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            </div>

            <div className="material-showcase__caption" aria-live="polite">
              <span className="material-showcase__tag">
                {activeMaterial.origin}
              </span>
              <h3 className="material-showcase__name">{activeMaterial.name}</h3>
              <p className="material-showcase__note">
                {activeMaterial.architecturalNote}
              </p>
            </div>
          </div>

          <div
            className="material-grid"
            role="group"
            aria-label="Architectural material swatches"
          >
            {MATERIALS.map((mat) => {
              const isSelected = mat.id === activeMaterial.id
              return (
                <button
                  key={mat.id}
                  type="button"
                  className="material-card"
                  data-selected={isSelected ? 'true' : 'false'}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(mat.id)}
                  onMouseEnter={() => setSelectedId(mat.id)}
                  onFocus={() => setSelectedId(mat.id)}
                >
                  <span
                    className={`material-card__swatch ${mat.swatchClass}`}
                    aria-hidden="true"
                  />
                  <span className="material-card__title">{mat.name}</span>
                  <span className="material-card__origin">{mat.origin}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
