import type { Booking } from '../types/booking'
import { formatDate, formatTime } from '../utils/formatters'

type BookingSummaryProps = {
  bookings: Booking[]
}

export function BookingSummary({ bookings }: BookingSummaryProps) {
  return (
    <section className="card" aria-labelledby="summary-heading">
      <header>
        <h2 id="summary-heading">Upcoming reservations</h2>
        <p>We keep the last five reservations you made during this session.</p>
      </header>

      {bookings.length === 0 ? (
        <p role="status">No reservations yet. Complete the form to see them listed here.</p>
      ) : (
        <ol className="reservation-list">
          {bookings.slice(0, 5).map((booking) => (
            <li key={booking.id}>
              <div>
                <p className="reservation-title">
                  {booking.firstName} {booking.lastName} &middot; {booking.guestCount} guests
                </p>
                <p className="reservation-meta">
                  {formatDate(booking.reservationDate)} at {formatTime(booking.reservationTime)} • {booking.seating} seating
                </p>
              </div>
              <span className={`status-chip ${booking.status}`}>{booking.status}</span>
              <p className="reservation-reference">Ref {booking.reference}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

