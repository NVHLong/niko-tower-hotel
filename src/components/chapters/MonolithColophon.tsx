import { useBooking } from '../../context/BookingContext'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import { NikoLogo } from '../NikoLogo'

export interface MonolithColophonProps {
  readonly onReplayIntro?: () => void
}

const CHAPTER_LINKS: readonly { readonly id: string; readonly label: string }[] =
  [
    { id: 'the-tower', label: 'The Tower' },
    { id: 'suites', label: 'Suites' },
    { id: 'materials', label: 'Materials' },
    { id: 'light', label: 'Light' },
    { id: 'hospitality', label: 'Hospitality' },
  ]

export function MonolithColophon({ onReplayIntro }: MonolithColophonProps) {
  const { openBookingDrawer } = useBooking()
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>({ threshold: 0.1 })

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer
      ref={ref}
      className="colophon"
      data-revealed={isVisible ? 'true' : 'false'}
      aria-label="NIKO Tower colophon"
    >
      <div className="colophon__inner">
        <div className="colophon__top">
          <div className="colophon__brand">
            <NikoLogo
              variant={isVisible ? 'shimmer' : 'gold'}
              height={48}
              className="colophon__logo"
            />
            <div className="colophon__brand-copy">
              <span className="colophon__brand-name">NIKO TOWER</span>
              <span className="colophon__brand-sub">
                Architectural Hospitality Concept
              </span>
            </div>
          </div>

          <button
            type="button"
            className="colophon__reserve"
            onClick={() => openBookingDrawer()}
          >
            Reserve a Suite
          </button>
        </div>

        <nav className="colophon__nav" aria-label="Chapter quick links">
          {CHAPTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className="colophon__link"
              onClick={() => scrollToSection(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="colophon__bottom">
          <p className="colophon__disclaimer">
            Architectural &amp; reservation preview concept for NIKO Tower
            Hotel. Interactive spatial floorplans and stay preferences are
            presented for demonstration purposes.
          </p>

          {onReplayIntro ? (
            <button
              type="button"
              className="colophon__replay"
              onClick={onReplayIntro}
            >
              Replay Intro
            </button>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
