import { useEffect, useRef, useState } from 'react'
import type { FloorHotspotZone, MasterFloorOverviewConfig } from '../types/floor'

export interface RoomDetailViewProps {
  readonly floor: MasterFloorOverviewConfig
  readonly activeZone: FloorHotspotZone | null
  readonly isVisible: boolean
  readonly onBackToOverview: () => void
}

interface DisplayedDetailLayer {
  readonly zoneId: string
  readonly zoneName: string
  readonly src: string
  readonly alt: string
}

type LoadStatus = 'idle' | 'loading' | 'loaded' | 'error'

/**
 * Reusable Room Detail View with decode-before-reveal crossfade (last-click-wins),
 * loading indicator, and graceful fallback. Never hardcodes floor or zone image paths;
 * all imagery is driven strictly by `MasterFloorOverviewConfig` / `FloorHotspotZone`.
 */
export function RoomDetailView({
  floor,
  activeZone,
  isVisible,
  onBackToOverview,
}: RoomDetailViewProps) {
  const [currentLayer, setCurrentLayer] = useState<DisplayedDetailLayer | null>(
    null,
  )
  const [previousLayer, setPreviousLayer] =
    useState<DisplayedDetailLayer | null>(null)
  const [isCrossfading, setIsCrossfading] = useState(false)
  const [loadStatus, setLoadStatus] = useState<LoadStatus>('idle')
  const [retryToken, setRetryToken] = useState(0)

  const requestIdRef = useRef(0)
  const crossfadeTimerRef = useRef<number | null>(null)
  const backButtonRef = useRef<HTMLButtonElement | null>(null)

  // Focus Back button cleanly when entering Detail mode via keyboard/pointer
  useEffect(() => {
    if (!isVisible) return
    const timer = window.setTimeout(() => {
      backButtonRef.current?.focus({ preventScroll: true })
    }, 60)
    return () => window.clearTimeout(timer)
  }, [isVisible])

  // Decode target zone image before swapping layers to eliminate flash/flicker
  useEffect(() => {
    if (!activeZone) {
      return
    }

    const targetSrc = activeZone.detailImageSrc
    const targetAlt =
      activeZone.detailImageAlt ??
      `${floor.code} ${floor.title} — ${activeZone.name} interior view`

    if (!targetSrc) {
      setLoadStatus('error')
      return
    }

    // If this exact image is already displayed and loaded, no swap needed
    if (
      currentLayer &&
      currentLayer.zoneId === activeZone.id &&
      currentLayer.src === targetSrc &&
      loadStatus === 'loaded'
    ) {
      return
    }

    const requestId = ++requestIdRef.current
    setLoadStatus('loading')

    let cancelled = false
    const loader = new Image()
    loader.decoding = 'async'
    loader.src = targetSrc

    const commitDecodedLayer = () => {
      if (cancelled || requestId !== requestIdRef.current) return

      const nextLayer: DisplayedDetailLayer = {
        zoneId: activeZone.id,
        zoneName: activeZone.name,
        src: targetSrc,
        alt: targetAlt,
      }

      setCurrentLayer((prev) => {
        if (prev && prev.src !== nextLayer.src) {
          setPreviousLayer(prev)
          setIsCrossfading(true)
          if (crossfadeTimerRef.current !== null) {
            window.clearTimeout(crossfadeTimerRef.current)
          }
          crossfadeTimerRef.current = window.setTimeout(() => {
            setIsCrossfading(false)
            setPreviousLayer(null)
            crossfadeTimerRef.current = null
          }, 380)
        }
        return nextLayer
      })
      setLoadStatus('loaded')
    }

    const handleLoadFailure = () => {
      if (cancelled || requestId !== requestIdRef.current) return
      setLoadStatus('error')
    }

    if (typeof loader.decode === 'function') {
      loader
        .decode()
        .then(commitDecodedLayer)
        .catch(() => {
          // Fallback to natural image load event if decode rejects on edge formats
          if (loader.complete && loader.naturalWidth > 0) {
            commitDecodedLayer()
          } else {
            handleLoadFailure()
          }
        })
    } else {
      loader.onload = commitDecodedLayer
      loader.onerror = handleLoadFailure
    }

    return () => {
      cancelled = true
    }
  }, [activeZone, floor.code, floor.title, retryToken])

  useEffect(() => {
    return () => {
      if (crossfadeTimerRef.current !== null) {
        window.clearTimeout(crossfadeTimerRef.current)
      }
    }
  }, [])

  return (
    <div
      className="room-detail"
      data-visible={isVisible ? 'true' : 'false'}
      data-zone-id={activeZone?.id ?? ''}
      data-load-status={loadStatus}
      data-crossfading={isCrossfading ? 'true' : 'false'}
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
      {/* Underlying previous zone image preserved during zone-to-zone crossfade */}
      {previousLayer ? (
        <img
          key={`prev-${previousLayer.zoneId}-${previousLayer.src}`}
          className="room-detail__image room-detail__image--previous"
          src={previousLayer.src}
          alt=""
          aria-hidden="true"
          width={floor.viewBoxWidth}
          height={floor.viewBoxHeight}
          draggable={false}
        />
      ) : null}

      {/* Active decoded Room Detail image */}
      {currentLayer && loadStatus !== 'error' ? (
        <img
          key={`curr-${currentLayer.zoneId}-${currentLayer.src}`}
          className={`room-detail__image room-detail__image--current${
            isCrossfading ? ' room-detail__image--entering' : ''
          }`}
          src={currentLayer.src}
          alt={currentLayer.alt}
          width={floor.viewBoxWidth}
          height={floor.viewBoxHeight}
          draggable={false}
        />
      ) : null}

      {/* Subtle architectural top-left Back to Overview control (unobtrusive glass pill) */}
      <div className="room-detail__overlay-bar">
        <button
          ref={backButtonRef}
          type="button"
          className="room-detail__back-button"
          onClick={onBackToOverview}
          aria-label={`Back to ${floor.category} Floor Overview`}
        >
          <span className="room-detail__back-arrow" aria-hidden="true">
            &larr;
          </span>
          <span>Back to Overview</span>
        </button>

        {activeZone ? (
          <span className="room-detail__zone-pill" aria-hidden="true">
            {activeZone.name}
          </span>
        ) : null}
      </div>

      {/* Loading indicator shown only while image is decoding */}
      {loadStatus === 'loading' ? (
        <div
          className="room-detail__status-pill"
          role="status"
          aria-live="polite"
        >
          <span className="room-detail__spinner" aria-hidden="true" />
          <span>Loading {activeZone?.name ?? 'room'} view…</span>
        </div>
      ) : null}

      {/* Graceful architectural fallback if detail image fails to load */}
      {loadStatus === 'error' ? (
        <div className="room-detail__fallback" role="alert">
          <p className="room-detail__fallback-eyebrow">
            {floor.code} · {activeZone?.name ?? 'Room Detail'}
          </p>
          <p className="room-detail__fallback-title">
            Unable to load the {activeZone?.name ?? 'room'} interior image.
          </p>
          <div className="room-detail__fallback-actions">
            <button
              type="button"
              className="room-detail__fallback-retry"
              onClick={() => setRetryToken((count) => count + 1)}
            >
              Retry
            </button>
            <button
              type="button"
              className="room-detail__fallback-back"
              onClick={onBackToOverview}
            >
              Back to Overview
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
