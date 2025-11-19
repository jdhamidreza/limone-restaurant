import type { Booking, BookingInput } from '../types/booking'
import { BookingForm } from '../components/BookingForm'
import { BookingSummary } from '../components/BookingSummary'

type ReservePageProps = {
  heroKeyFact: string
  bookings: Booking[]
  times: string[]
  isLoadingTimes: boolean
  error: string | null
  selectedDate: string
  onDateChange: (nextDate: string) => void
  onSubmitBooking: (input: BookingInput) => Promise<void>
}

export function ReservePage({
  heroKeyFact,
  bookings,
  times,
  isLoadingTimes,
  error,
  selectedDate,
  onDateChange,
  onSubmitBooking
}: ReservePageProps) {
  return (
    <main className="dashboard" aria-live="polite">
      <section className="availability-banner" aria-live="polite">
        <p>{heroKeyFact}</p>
        {error && <p className="field-error">{error}</p>}
      </section>

      <div className="layout-grid">
        <BookingForm
          availableTimes={times}
          isLoadingTimes={isLoadingTimes}
          date={selectedDate}
          onDateChange={onDateChange}
          onSubmitBooking={onSubmitBooking}
        />
        <BookingSummary bookings={bookings} />
      </div>
    </main>
  )
}


