import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { assetUrl } from '../utils/assetUrl'
import './NikoLogo.css'

export type NikoLogoVariant = 'gold' | 'ivory' | 'shimmer' | 'adaptive'

export interface NikoLogoProps {
  readonly variant?: NikoLogoVariant
  readonly height?: number | string
  readonly className?: string
  readonly ariaLabel?: string
}

type RenderMode = 'mask' | 'image' | 'text'

const MASK_SRC = assetUrl('media/niko-logo-mask.png')
const FALLBACK_IMG_SRC = assetUrl('media/niko-logo.png')

function supportsCssMask(): boolean {
  if (typeof CSS === 'undefined' || typeof CSS.supports !== 'function') {
    return true
  }
  return (
    CSS.supports('mask-image', 'url("")') ||
    CSS.supports('-webkit-mask-image', 'url("")')
  )
}

export function NikoLogo({
  variant = 'gold',
  height = 38,
  className = '',
  ariaLabel = 'NIKO TOWER',
}: NikoLogoProps) {
  const [renderMode, setRenderMode] = useState<RenderMode>(() =>
    supportsCssMask() ? 'mask' : 'image',
  )

  useEffect(() => {
    if (renderMode !== 'mask') return
    let cancelled = false
    const probe = new Image()
    probe.onerror = () => {
      if (!cancelled) {
        setRenderMode('image')
      }
    }
    probe.src = MASK_SRC
    return () => {
      cancelled = true
    }
  }, [renderMode])

  const resolvedHeight = typeof height === 'number' ? `${height}px` : height
  const wrapperStyle: CSSProperties =
    renderMode === 'text' ? {} : { height: resolvedHeight }

  const maskStyle: CSSProperties = {
    maskImage: `url("${MASK_SRC}")`,
    WebkitMaskImage: `url("${MASK_SRC}")`,
  }

  return (
    <span
      className={`niko-logo niko-logo--${variant}${className ? ` ${className}` : ''}`}
      style={wrapperStyle}
      role="img"
      aria-label={ariaLabel}
    >
      {renderMode === 'mask' ? (
        <span className="niko-logo__mask" style={maskStyle} aria-hidden="true" />
      ) : renderMode === 'image' ? (
        <img
          className="niko-logo__fallback-img"
          src={FALLBACK_IMG_SRC}
          alt=""
          aria-hidden="true"
          draggable={false}
          onError={() => setRenderMode('text')}
        />
      ) : (
        <span className="niko-logo__fallback-text" aria-hidden="true">
          NIKO TOWER
        </span>
      )}
    </span>
  )
}
