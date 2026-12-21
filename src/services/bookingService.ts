export interface BookingFormInput {
  readonly suiteId: string
  readonly suiteLabel: string
  readonly checkIn: string
  readonly checkOut: string
  readonly guests: number
  readonly fullName: string
  readonly email: string
  readonly phone?: string
}

export interface BookingValidationErrors {
  suiteId?: string
  checkIn?: string
  checkOut?: string
  guests?: string
  fullName?: string
  email?: string
  phone?: string
}

export interface BookingValidationResult {
  readonly valid: boolean
  readonly nights: number
  readonly errors: BookingValidationErrors
}

export interface DemoBookingConfirmation {
  readonly referenceCode: string
  readonly submittedAt: string
  readonly suiteId: string
  readonly suiteLabel: string
  readonly checkIn: string
  readonly checkOut: string
  readonly nights: number
  readonly guests: number
  readonly fullName: string
  readonly email: string
  readonly phone: string
}

const STORAGE_KEY = 'niko_demo_bookings'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[+\d][\d\s().-]{6,20}$/
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

/**
 * Returns today's date in local timezone as `YYYY-MM-DD` to avoid UTC date drift.
 */
export function getLocalTodayIso(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function parseLocalDate(iso: string): Date | null {
  if (!ISO_DATE_PATTERN.test(iso)) return null
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  if (
    date.getFullYear() !== y ||
    date.getMonth() !== m - 1 ||
    date.getDate() !== d
  ) {
    return null
  }
  return date
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = parseLocalDate(checkIn)
  const end = parseLocalDate(checkOut)
  if (!start || !end) return 0
  const diffMs = end.getTime() - start.getTime()
  return Math.round(diffMs / 86_400_000)
}

const VALID_SUITE_IDS = new Set([
  'master-01',
  'master-02',
  'master-03',
  'master-04',
  'master-05',
])

export function validateBookingInput(
  input: BookingFormInput,
): BookingValidationResult {
  const errors: BookingValidationErrors = {}
  const todayIso = getLocalTodayIso()

  if (!VALID_SUITE_IDS.has(input.suiteId)) {
    errors.suiteId = 'Please select a valid residence tier.'
  }

  const parsedCheckIn = parseLocalDate(input.checkIn)
  if (!parsedCheckIn) {
    errors.checkIn = 'Please select a valid check-in date.'
  } else if (input.checkIn < todayIso) {
    errors.checkIn = 'Check-in cannot be earlier than today.'
  }

  const parsedCheckOut = parseLocalDate(input.checkOut)
  const nights = calculateNights(input.checkIn, input.checkOut)
  if (!parsedCheckOut) {
    errors.checkOut = 'Please select a valid check-out date.'
  } else if (parsedCheckIn && nights < 1) {
    errors.checkOut = 'Check-out must be at least 1 night after check-in.'
  }

  if (
    !Number.isInteger(input.guests) ||
    input.guests < 1 ||
    input.guests > 4
  ) {
    errors.guests = 'Guests must be between 1 and 4.'
  }

  const trimmedName = input.fullName.trim()
  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name.'
  }

  const trimmedEmail = input.email.trim()
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  const trimmedPhone = (input.phone ?? '').trim()
  if (trimmedPhone.length > 0 && !PHONE_PATTERN.test(trimmedPhone)) {
    errors.phone = 'Please enter a valid phone number or leave it blank.'
  }

  return {
    valid: Object.keys(errors).length === 0,
    nights: Math.max(0, nights),
    errors,
  }
}

function generateReferenceCode(): string {
  let suffix = ''
  for (let i = 0; i < 4; i += 1) {
    const idx = Math.floor(Math.random() * CODE_ALPHABET.length)
    suffix += CODE_ALPHABET[idx]
  }
  return `NIKO-DEMO-${suffix}`
}

function persistDemoBooking(record: DemoBookingConfirmation): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    const existing = Array.isArray(parsed) ? parsed : []
    const updated = [record, ...existing].slice(0, 10)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Ignore storage quota or private-mode access errors
  }
}

export async function submitDemoBooking(
  input: BookingFormInput,
): Promise<DemoBookingConfirmation> {
  const validation = validateBookingInput(input)
  if (!validation.valid) {
    throw new Error('Booking input is invalid.')
  }

  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, 680)
  })

  const confirmation: DemoBookingConfirmation = {
    referenceCode: generateReferenceCode(),
    submittedAt: new Date().toISOString(),
    suiteId: input.suiteId,
    suiteLabel: input.suiteLabel,
    checkIn: input.checkIn,
    checkOut: input.checkOut,
    nights: validation.nights,
    guests: input.guests,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: (input.phone ?? '').trim(),
  }

  persistDemoBooking(confirmation)
  return confirmation
}
