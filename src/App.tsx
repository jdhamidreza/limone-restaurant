import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useMemo, useState } from 'react'
import type { Booking, BookingInput } from './types/booking'
import { Navigation } from './components/Navigation'
import { AppFooter } from './components/AppFooter'
import { useAvailableTimes } from './hooks/useAvailableTimes'
import { submitReservation } from './services/reservations'
import { HomePage } from './pages/HomePage'
import { MenuPage } from './pages/MenuPage'
import { AboutPage } from './pages/AboutPage'
import { ReservePage } from './pages/ReservePage'
import { RegisterPage } from './pages/RegisterPage'
import { LoginPage } from './pages/LoginPage'
import { ScrollToHash } from './components/ScrollToHash'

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
    <BrowserRouter>
      <ScrollToHash />
      <div className="app-shell">
        <Navigation />

        <Routes>
          <Route path="/" element={<HomePage heroKeyFact={heroKeyFact} error={error} />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/reserve"
            element={
              <ReservePage
                heroKeyFact={heroKeyFact}
                bookings={bookings}
                times={times}
                isLoadingTimes={isLoading}
                error={error}
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
                onSubmitBooking={handleSubmit}
              />
            }
          />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>

        <AppFooter />
      </div>
    </BrowserRouter>
  )
}

export default App

