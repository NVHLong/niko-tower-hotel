import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'

export type ActiveZoneId = null | 'bedroom' | 'living-area' | 'bathroom'

export type ExplorerViewState =
  | 'hero'
  | 'floor_open'
  | 'zone_detail'
  | 'booking_drawer'

export interface BookingContextValue {
  readonly checkIn: string
  readonly checkOut: string
  readonly guests: number
  readonly selectedFloorId: string | null
  readonly activeZoneId: ActiveZoneId
  readonly viewState: ExplorerViewState
  readonly setCheckIn: (value: string) => void
  readonly setCheckOut: (value: string) => void
  readonly setGuests: (value: number) => void
  readonly selectFloor: (floorId: string | null) => void
  readonly selectZone: (zoneId: ActiveZoneId) => void
  readonly closeFloor: () => void
  readonly openBookingDrawer: (floorId?: string | null) => void
  readonly closeBookingDrawer: () => void
  readonly setViewState: (state: ExplorerViewState) => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

export interface BookingProviderProps {
  readonly children: ReactNode
}

export function BookingProvider({ children }: BookingProviderProps) {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuestsState] = useState(2)
  const [selectedFloorId, setSelectedFloorId] = useState<string | null>(null)
  const [activeZoneId, setActiveZoneId] = useState<ActiveZoneId>(null)
  const [viewState, setViewState] = useState<ExplorerViewState>('hero')

  const setGuests = useCallback((value: number) => {
    const clamped = Math.max(1, Math.min(6, Math.round(value)))
    setGuestsState(clamped)
  }, [])

  const selectFloor = useCallback((floorId: string | null) => {
    if (!floorId) {
      setSelectedFloorId(null)
      setActiveZoneId(null)
      setViewState('hero')
      return
    }
    setSelectedFloorId(floorId)
    setActiveZoneId(null)
    setViewState('floor_open')
  }, [])

  const selectZone = useCallback((zoneId: ActiveZoneId) => {
    if (!zoneId) {
      setActiveZoneId(null)
      setViewState('floor_open')
      return
    }
    setActiveZoneId(zoneId)
    setViewState('zone_detail')
  }, [])

  const closeFloor = useCallback(() => {
    setActiveZoneId(null)
    setSelectedFloorId(null)
    setViewState('hero')
  }, [])

  const openBookingDrawer = useCallback((floorId?: string | null) => {
    if (floorId !== undefined) {
      setSelectedFloorId(floorId)
    }
    setViewState('booking_drawer')
  }, [])

  const closeBookingDrawer = useCallback(() => {
    if (selectedFloorId) {
      setViewState(activeZoneId ? 'zone_detail' : 'floor_open')
    } else {
      setViewState('hero')
    }
  }, [activeZoneId, selectedFloorId])

  const value = useMemo<BookingContextValue>(
    () => ({
      checkIn,
      checkOut,
      guests,
      selectedFloorId,
      activeZoneId,
      viewState,
      setCheckIn,
      setCheckOut,
      setGuests,
      selectFloor,
      selectZone,
      closeFloor,
      openBookingDrawer,
      closeBookingDrawer,
      setViewState,
    }),
    [
      checkIn,
      checkOut,
      guests,
      selectedFloorId,
      activeZoneId,
      viewState,
      setGuests,
      selectFloor,
      selectZone,
      closeFloor,
      openBookingDrawer,
      closeBookingDrawer,
    ],
  )

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  )
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext)
  if (!ctx) {
    throw new Error('useBooking must be used within a BookingProvider')
  }
  return ctx
}
