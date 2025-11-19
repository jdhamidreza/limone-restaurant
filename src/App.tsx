import { useMemo, useState } from 'react'
import type { Booking, BookingInput } from './types/booking'
import { BookingForm } from './components/BookingForm'
import { BookingSummary } from './components/BookingSummary'
import { Hero } from './components/Hero'
import { Navigation } from './components/Navigation'
import { AppFooter } from './components/AppFooter'
import { useAvailableTimes } from './hooks/useAvailableTimes'
import { submitReservation } from './services/reservations'

const today = new Date().toISOString().split('T')[0]

function App() {
  const [selectedDate, setSelectedDate] = useState(today)
  const [bookings, setBookings] = useState<Booking[]>([])

  const { times, isLoading, error } = useAvailableTimes(selectedDate)

  const handleSubmit = async (payload: BookingInput) => {
    const created = await submitReservation(payload)
    setBookings((prev) => [created, ...prev])
  }

  const heroKeyFact = useMemo(() => `${times.length || 'No'} slots open for ${selectedDate}`, [times, selectedDate])

  return (
    <div className="app-shell">
      <Navigation />
      <Hero />

      <main className="dashboard" aria-live="polite">
        <section className="availability-banner" aria-live="polite">
          <p>{heroKeyFact}</p>
          {error && <p className="field-error">{error}</p>}
        </section>

        <div className="layout-grid">
          <BookingForm
            availableTimes={times}
            isLoadingTimes={isLoading}
            date={selectedDate}
            onDateChange={setSelectedDate}
            onSubmitBooking={handleSubmit}
          />
          <BookingSummary bookings={bookings} />
        </div>
      </main>

      <AppFooter />
    </div>
  )
}

export default App

