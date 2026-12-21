import { useEffect } from 'react'
import { NikoLogo } from './NikoLogo'
import './OpeningCinematic.css'

export type IntroPhase =
  | 'darkness'
  | 'emerge'
  | 'illuminate'
  | 'reveal'
  | 'brand'
  | 'enter'
  | 'done'

export interface OpeningCinematicProps {
  readonly phase: IntroPhase
  readonly onSkip: () => void
}

/**
 * 6-Scene Architectural Awakening overlay (Scenes 01–04 drive SpatialHeroExplorer directly;
 * Scene 05 reveals the NIKO logo; Scene 06 fades into the interactive experience).
 * Unmounts completely when `phase === 'done'`.
 */
export function OpeningCinematic({ phase, onSkip }: OpeningCinematicProps) {
  useEffect(() => {
    if (phase === 'done') return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onSkip()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [phase, onSkip])

  if (phase === 'done') return null

  const showBrand = phase === 'brand'

  return (
    <div
      className="opening-cinematic"
      data-phase={phase}
      role="presentation"
      onClick={onSkip}
    >
      <div
        className="opening-cinematic__brand-veil"
        data-visible={showBrand ? 'true' : 'false'}
        aria-hidden={!showBrand}
      >
        <div className="opening-cinematic__center">
          <div className="opening-cinematic__mask">
            <div className="opening-cinematic__logo">
              <NikoLogo variant="shimmer" height={96} />
            </div>
          </div>
          <span className="opening-cinematic__hairline" aria-hidden="true" />
          <p className="opening-cinematic__subtitle">
            Hotel &amp; Private Residences
          </p>
        </div>
      </div>

      <button
        type="button"
        className="opening-cinematic__skip"
        onClick={(event) => {
          event.stopPropagation()
          onSkip()
        }}
        aria-label="Skip opening architectural awakening"
      >
        Skip Intro
      </button>
    </div>
  )
}
