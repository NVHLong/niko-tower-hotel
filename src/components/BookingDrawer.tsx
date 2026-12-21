import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useBooking } from '../context/BookingContext'
import {
  calculateNights,
  getLocalTodayIso,
  submitDemoBooking,
  validateBookingInput,
} from '../services/bookingService'
import type {
  BookingValidationErrors,
  DemoBookingConfirmation,
} from '../services/bookingService'
import type { BuildingExplorerConfig } from '../types/building'
import type { MasterFloorOverviewConfig } from '../types/floor'
import './BookingDrawer.css'

export interface BookingDrawerProps {
  readonly config: BuildingExplorerConfig
  readonly floorRegistry: Readonly<Record<string, MasterFloorOverviewConfig>>
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function BookingDrawer({ config, floorRegistry }: BookingDrawerProps) {
  const {
    checkIn,
    checkOut,
    guests,
    selectedFloorId,
    viewState,
    setCheckIn,
    setCheckOut,
    setGuests,
    closeBookingDrawer,
  } = useBooking()

  const isOpen = viewState === 'booking_drawer'
  const todayIso = useMemo(() => getLocalTodayIso(), [])

  const [draftSuiteId, setDraftSuiteId] = useState<string>('master-01')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<BookingValidationErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmation, setConfirmation] =
    useState<DemoBookingConfirmation | null>(null)
  const [copied, setCopied] = useState(false)

  const drawerRef = useRef<HTMLElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  // Sync drawer suite selection whenever BookingContext opens with a chosen floor
  useEffect(() => {
    if (selectedFloorId && floorRegistry[selectedFloorId]) {
      setDraftSuiteId(selectedFloorId)
    }
  }, [selectedFloorId, floorRegistry, isOpen])

  const activeSuiteId = floorRegistry[draftSuiteId] ? draftSuiteId : 'master-01'
  const activeSuite = floorRegistry[activeSuiteId] ?? floorRegistry['master-01']
  const suiteLabel = `${activeSuite.code} · ${activeSuite.category} — ${activeSuite.designDirection}`

  // Present suites 01 -> 05 in drawer
  const orderedBands = useMemo(() => [...config.bands].reverse(), [config.bands])
  const previewNights = calculateNights(checkIn, checkOut)

  const handleClose = useCallback(() => {
    setErrors({})
    setCopied(false)
    closeBookingDrawer()
  }, [closeBookingDrawer])

  const handleDone = useCallback(() => {
    setFullName('')
    setEmail('')
    setPhone('')
    setErrors({})
    setConfirmation(null)
    setCopied(false)
    closeBookingDrawer()
  }, [closeBookingDrawer])

  // Capture trigger focus on open, restore focus on close, and trap Tab inside drawer
  useEffect(() => {
    if (!isOpen) {
      if (previousFocusRef.current) {
        previousFocusRef.current.focus({ preventScroll: true })
        previousFocusRef.current = null
      }
      return
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true })
    }, 40)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        handleClose()
        return
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, handleClose])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const input = {
      suiteId: activeSuiteId,
      suiteLabel,
      checkIn,
      checkOut,
      guests,
      fullName,
      email,
      phone,
    }

    const validation = validateBookingInput(input)
    if (!validation.valid) {
      setErrors(validation.errors)
      return
    }

    setErrors({})
    setIsSubmitting(true)
    try {
      const result = await submitDemoBooking(input)
      setConfirmation(result)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCopyCode = async () => {
    if (!confirmation) return
    const code = confirmation.referenceCode
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = code
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const drawerContent = (
    <>
      <div
        className="booking-drawer-backdrop"
        data-open={isOpen ? 'true' : 'false'}
        onClick={handleClose}
        aria-hidden={!isOpen}
      />

      <aside
        ref={drawerRef}
        className="booking-drawer"
        data-open={isOpen ? 'true' : 'false'}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-drawer-title"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <header className="booking-drawer__header">
          <div className="booking-drawer__heading-group">
            <span className="booking-drawer__eyebrow">
              {confirmation ? 'Reservation Reference' : 'Private Inquiry'}
            </span>
            <h2 id="booking-drawer-title" className="booking-drawer__title">
              {confirmation ? 'Inquiry Confirmed' : 'Reserve a Suite'}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="booking-drawer__close"
            onClick={handleClose}
            aria-label="Close reservation drawer"
          >
            &times;
          </button>
        </header>

        {confirmation ? (
          <div className="booking-confirm">
            <div className="booking-confirm__code-box" role="status">
              <span className="booking-confirm__code-label">
                Demo Reference Code
              </span>
              <span className="booking-confirm__code">
                {confirmation.referenceCode}
              </span>
            </div>

            <dl className="booking-confirm__summary">
              <dt>Residence</dt>
              <dd>{confirmation.suiteLabel}</dd>
              <dt>Check-In</dt>
              <dd>{confirmation.checkIn}</dd>
              <dt>Check-Out</dt>
              <dd>{confirmation.checkOut}</dd>
              <dt>Stay Length</dt>
              <dd>
                {confirmation.nights}{' '}
                {confirmation.nights === 1 ? 'Night' : 'Nights'}
              </dd>
              <dt>Guests</dt>
              <dd>
                {confirmation.guests}{' '}
                {confirmation.guests === 1 ? 'Guest' : 'Guests'}
              </dd>
              <dt>Guest</dt>
              <dd>{confirmation.fullName}</dd>
              <dt>Email</dt>
              <dd>{confirmation.email}</dd>
              {confirmation.phone ? (
                <>
                  <dt>Phone</dt>
                  <dd>{confirmation.phone}</dd>
                </>
              ) : null}
            </dl>

            <p className="booking-drawer__demo-note">
              Demo Preview &mdash; No payment charged. Your reference code has
              been saved locally for preview purposes.
            </p>

            <div className="booking-confirm__actions">
              <button
                type="button"
                className="booking-confirm__copy"
                onClick={handleCopyCode}
              >
                {copied ? 'Copied' : 'Copy Code'}
              </button>
              <button
                type="button"
                className="booking-confirm__done"
                onClick={handleDone}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="booking-drawer__suites">
              <span className="booking-drawer__section-label">
                Residence Tier
              </span>
              <div
                className="booking-drawer__suite-list"
                role="radiogroup"
                aria-label="Select residence tier"
              >
                {orderedBands.map((band) => {
                  const isAvailable =
                    band.status === 'available' &&
                    Boolean(floorRegistry[band.masterFloorId])
                  const isSelected =
                    isAvailable && band.masterFloorId === activeSuiteId

                  return (
                    <button
                      key={`drawer-${band.id}`}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={!isAvailable}
                      className="booking-drawer__suite-option"
                      data-selected={isSelected ? 'true' : 'false'}
                      onClick={() => {
                        if (isAvailable) {
                          setDraftSuiteId(band.masterFloorId)
                          if (errors.suiteId) {
                            setErrors((prev) => ({
                              ...prev,
                              suiteId: undefined,
                            }))
                          }
                        }
                      }}
                    >
                      <span className="booking-drawer__suite-main">
                        <span className="booking-drawer__suite-code">
                          {band.code}
                        </span>
                        <span className="booking-drawer__suite-name">
                          {band.category}
                        </span>
                      </span>
                      <span className="booking-drawer__suite-tag">
                        {isSelected
                          ? 'Selected'
                          : isAvailable
                            ? 'Available'
                            : 'Private Preview Soon'}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <form
              className="booking-drawer__form"
              noValidate
              onSubmit={handleSubmit}
            >
              <div className="booking-drawer__dates-grid">
                <label className="booking-drawer__row">
                  <span className="booking-drawer__field-label">Check-In</span>
                  <input
                    type="date"
                    className="booking-drawer__input"
                    value={checkIn}
                    min={todayIso}
                    aria-invalid={Boolean(errors.checkIn)}
                    onChange={(event) => {
                      setCheckIn(event.target.value)
                      if (errors.checkIn) {
                        setErrors((prev) => ({ ...prev, checkIn: undefined }))
                      }
                    }}
                  />
                  {errors.checkIn ? (
                    <p className="booking-drawer__error" role="alert">
                      {errors.checkIn}
                    </p>
                  ) : null}
                </label>

                <label className="booking-drawer__row">
                  <span className="booking-drawer__field-label">Check-Out</span>
                  <input
                    type="date"
                    className="booking-drawer__input"
                    value={checkOut}
                    min={checkIn || todayIso}
                    aria-invalid={Boolean(errors.checkOut)}
                    onChange={(event) => {
                      setCheckOut(event.target.value)
                      if (errors.checkOut) {
                        setErrors((prev) => ({ ...prev, checkOut: undefined }))
                      }
                    }}
                  />
                  {errors.checkOut ? (
                    <p className="booking-drawer__error" role="alert">
                      {errors.checkOut}
                    </p>
                  ) : null}
                </label>
              </div>

              {previewNights > 0 ? (
                <div className="booking-drawer__nights-bar">
                  <span>Selected Duration</span>
                  <span className="booking-drawer__nights-val">
                    {previewNights} {previewNights === 1 ? 'Night' : 'Nights'}
                  </span>
                </div>
              ) : null}

              <div className="booking-drawer__guests-row">
                <span className="booking-drawer__field-label">
                  Guests (1&ndash;4)
                </span>
                <div className="booking-drawer__stepper-group">
                  <button
                    type="button"
                    className="booking-drawer__stepper"
                    disabled={guests <= 1}
                    onClick={() => setGuests(guests - 1)}
                    aria-label="Decrease guests"
                  >
                    &minus;
                  </button>
                  <span className="booking-drawer__guest-count">
                    {guests} {guests === 1 ? 'Guest' : 'Guests'}
                  </span>
                  <button
                    type="button"
                    className="booking-drawer__stepper"
                    disabled={guests >= 4}
                    onClick={() => setGuests(guests + 1)}
                    aria-label="Increase guests"
                  >
                    +
                  </button>
                </div>
              </div>
              {errors.guests ? (
                <p className="booking-drawer__error" role="alert">
                  {errors.guests}
                </p>
              ) : null}

              <label className="booking-drawer__row">
                <span className="booking-drawer__field-label">Full Name *</span>
                <input
                  type="text"
                  autoComplete="name"
                  className="booking-drawer__input"
                  placeholder="Your full name"
                  value={fullName}
                  aria-invalid={Boolean(errors.fullName)}
                  onChange={(event) => {
                    setFullName(event.target.value)
                    if (errors.fullName) {
                      setErrors((prev) => ({ ...prev, fullName: undefined }))
                    }
                  }}
                />
                {errors.fullName ? (
                  <p className="booking-drawer__error" role="alert">
                    {errors.fullName}
                  </p>
                ) : null}
              </label>

              <label className="booking-drawer__row">
                <span className="booking-drawer__field-label">Email *</span>
                <input
                  type="email"
                  autoComplete="email"
                  className="booking-drawer__input"
                  placeholder="name@example.com"
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }))
                    }
                  }}
                />
                {errors.email ? (
                  <p className="booking-drawer__error" role="alert">
                    {errors.email}
                  </p>
                ) : null}
              </label>

              <label className="booking-drawer__row">
                <span className="booking-drawer__field-label">
                  Phone (Optional)
                </span>
                <input
                  type="tel"
                  autoComplete="tel"
                  className="booking-drawer__input"
                  placeholder="Optional contact number"
                  value={phone}
                  aria-invalid={Boolean(errors.phone)}
                  onChange={(event) => {
                    setPhone(event.target.value)
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }))
                    }
                  }}
                />
                {errors.phone ? (
                  <p className="booking-drawer__error" role="alert">
                    {errors.phone}
                  </p>
                ) : null}
              </label>

              <p className="booking-drawer__demo-note">
                Demo Preview &mdash; No payment charged.
              </p>

              <button
                type="submit"
                className="booking-drawer__submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Preparing Reference…' : 'Confirm Demo Inquiry'}
              </button>
            </form>
          </>
        )}
      </aside>
    </>
  )

  if (typeof document === 'undefined') {
    return drawerContent
  }

  return createPortal(drawerContent, document.body)
}
