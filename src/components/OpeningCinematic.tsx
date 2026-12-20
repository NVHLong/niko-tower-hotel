import { useCallback, useEffect, useRef, useState } from 'react'
import { NikoLogo } from './NikoLogo'
import './OpeningCinematic.css'

const SESSION_KEY = 'niko_intro_seen'

function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false
  }
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== '1'
  } catch {
    return true
  }
}

function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // Ignore storage restriction errors in private browsing
  }
}

/**
 * Brief (~2s) one-per-session opening veil over the already-mounted Hero.
 * Unmounts completely upon completion or skip so Hero interaction is never blocked.
 */
export function OpeningCinematic() {
  const [mounted, setMounted] = useState<boolean>(() => shouldPlayIntro())
  const [exiting, setExiting] = useState(false)
  const exitTimerRef = useRef<number | null>(null)
  const unmountTimerRef = useRef<number | null>(null)

  const clearTimers = () => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current)
      exitTimerRef.current = null
    }
    if (unmountTimerRef.current !== null) {
      window.clearTimeout(unmountTimerRef.current)
      unmountTimerRef.current = null
    }
  }

  const dismissNow = useCallback(() => {
    clearTimers()
    markIntroSeen()
    setExiting(true)
    unmountTimerRef.current = window.setTimeout(() => {
      setMounted(false)
    }, 260)
  }, [])

  useEffect(() => {
    if (!mounted) return

    exitTimerRef.current = window.setTimeout(() => {
      markIntroSeen()
      setExiting(true)
      unmountTimerRef.current = window.setTimeout(() => {
        setMounted(false)
      }, 560)
    }, 1520)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        dismissNow()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      clearTimers()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mounted, dismissNow])

  if (!mounted) return null

  return (
    <div
      className="opening-cinematic"
      data-exiting={exiting ? 'true' : 'false'}
      role="presentation"
      onClick={dismissNow}
    >
      <div className="opening-cinematic__center">
        <div className="opening-cinematic__logo">
          <NikoLogo variant="shimmer" height={72} />
        </div>
        <span className="opening-cinematic__hairline" aria-hidden="true" />
        <p className="opening-cinematic__title">NIKO TOWER</p>
      </div>

      <button
        type="button"
        className="opening-cinematic__skip"
        onClick={(event) => {
          event.stopPropagation()
          dismissNow()
        }}
        aria-label="Skip opening introduction"
      >
        Skip Intro
      </button>
    </div>
  )
}
