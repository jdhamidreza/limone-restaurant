import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { BookingInput, Occasion, SeatingPreference } from '../types/booking'
import type { BookingErrors } from '../utils/validation'
import { hasErrors, validateBooking } from '../utils/validation'

const seatingOptions: { label: string; value: SeatingPreference }[] = [
  { label: 'Main dining room', value: 'indoor' },
  { label: 'Garden patio', value: 'outdoor' },
  { label: 'Rooftop lounge', value: 'rooftop' }
]

const occasionOptions: { label: string; value: Occasion }[] = [
  { label: 'Birthday', value: 'birthday' },
  { label: 'Anniversary', value: 'anniversary' },
  { label: 'Engagement', value: 'engagement' },
  { label: 'Business', value: 'business' },
  { label: 'Just dinner', value: 'other' }
]

const buildInitialState = (date: string): BookingInput => ({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  reservationDate: date,
  reservationTime: '',
  guestCount: 2,
  seating: 'indoor',
  occasion: 'other',
  requests: ''
})

type BookingFormProps = {
  availableTimes: string[]
  isLoadingTimes: boolean
  date: string
  onDateChange: (nextDate: string) => void
  onSubmitBooking: (input: BookingInput) => Promise<void>
}

export function BookingForm({ availableTimes, isLoadingTimes, date, onDateChange, onSubmitBooking }: BookingFormProps) {
  const [values, setValues] = useState<BookingInput>(() => buildInitialState(date))
  const [errors, setErrors] = useState<BookingErrors>({})
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setValues((prev) => ({ ...prev, reservationDate: date }))
  }, [date])

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setValues((prev) => ({
      ...prev,
      [name]: name === 'guestCount' ? Number(value) : value
    }))
    if (errors[name as keyof BookingErrors]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name as keyof BookingErrors]
        return next
      })
    }
    if (name === 'reservationDate') {
      onDateChange(value)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatusMessage(null)
    const validation = validateBooking(values)
    setErrors(validation)
    if (hasErrors(validation)) {
      return
    }

    try {
      setIsSubmitting(true)
      await onSubmitBooking(values)
      setStatusMessage('Your table is booked! A confirmation email is on its way.')
      setValues(buildInitialState(values.reservationDate))
    } catch (err) {
      setStatusMessage('We could not confirm the booking. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderError = (key: keyof BookingErrors) =>
    errors[key] ? (
      <p className="field-error" role="alert" id={`${key}-error`}>
        {errors[key]}
      </p>
    ) : null

  return (
    <section aria-labelledby="booking-heading" className="card">
      <header>
        <h2 id="booking-heading">Reserve a table</h2>
        <p>We confirm most bookings instantly. Required fields are marked with *</p>
      </header>

      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        <div className="two-column">
          <label htmlFor="firstName">
            First name*
            <input
              id="firstName"
              name="firstName"
              type="text"
              minLength={2}
              autoComplete="given-name"
              value={values.firstName}
              onChange={handleChange}
              aria-describedby={errors.firstName ? 'firstName-error' : undefined}
              aria-invalid={Boolean(errors.firstName)}
              required
            />
            {renderError('firstName')}
          </label>

          <label htmlFor="lastName">
            Last name*
            <input
              id="lastName"
              name="lastName"
              type="text"
              minLength={2}
              autoComplete="family-name"
              value={values.lastName}
              onChange={handleChange}
              aria-describedby={errors.lastName ? 'lastName-error' : undefined}
              aria-invalid={Boolean(errors.lastName)}
              required
            />
            {renderError('lastName')}
          </label>
        </div>

        <div className="two-column">
          <label htmlFor="email">
            Email address*
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              aria-describedby={errors.email ? 'email-error' : undefined}
              aria-invalid={Boolean(errors.email)}
              required
            />
            {renderError('email')}
          </label>

          <label htmlFor="phone">
            Phone number*
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={handleChange}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              aria-invalid={Boolean(errors.phone)}
              placeholder="+1 312 555 0101"
              required
            />
            {renderError('phone')}
          </label>
        </div>

        <div className="two-column">
          <label htmlFor="reservationDate">
            Date*
            <input
              id="reservationDate"
              name="reservationDate"
              type="date"
              value={values.reservationDate}
              onChange={handleChange}
              aria-describedby={errors.reservationDate ? 'reservationDate-error' : undefined}
              aria-invalid={Boolean(errors.reservationDate)}
              required
            />
            {renderError('reservationDate')}
          </label>

          <label htmlFor="reservationTime">
            Time*
            <select
              id="reservationTime"
              name="reservationTime"
              value={values.reservationTime}
              onChange={handleChange}
              aria-describedby={errors.reservationTime ? 'reservationTime-error' : undefined}
              aria-invalid={Boolean(errors.reservationTime)}
              required
              disabled={isLoadingTimes || availableTimes.length === 0}
            >
              <option value="">Select a time</option>
              {availableTimes.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            {isLoadingTimes && <p className="field-hint">Refreshing availability…</p>}
            {!isLoadingTimes && availableTimes.length === 0 && (
              <p className="field-hint">No times left for this date. Try another day.</p>
            )}
            {renderError('reservationTime')}
          </label>
        </div>

        <div className="two-column">
          <label htmlFor="guestCount">
            Guests*
            <input
              id="guestCount"
              name="guestCount"
              type="number"
              min={1}
              max={12}
              value={values.guestCount}
              onChange={handleChange}
              aria-describedby={errors.guestCount ? 'guestCount-error' : undefined}
              aria-invalid={Boolean(errors.guestCount)}
              required
            />
            {renderError('guestCount')}
          </label>

          <label htmlFor="occasion">
            Occasion
            <select id="occasion" name="occasion" value={values.occasion} onChange={handleChange}>
              {occasionOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <fieldset>
          <legend>Seating preference</legend>
          <div className="radio-grid">
            {seatingOptions.map((option) => (
              <label key={option.value}>
                <input
                  type="radio"
                  name="seating"
                  value={option.value}
                  checked={values.seating === option.value}
                  onChange={handleChange}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <label htmlFor="requests">
          Special requests
          <textarea
            id="requests"
            name="requests"
            rows={4}
            maxLength={300}
            value={values.requests}
            onChange={handleChange}
            aria-describedby={errors.requests ? 'requests-error' : undefined}
            aria-invalid={Boolean(errors.requests)}
            placeholder="Let us know about dietary needs or celebrations."
          />
          <div className="field-meta">
            <span>{300 - values.requests.length} characters left</span>
          </div>
          {renderError('requests')}
        </label>

        <div className="form-actions">
          <button type="submit" className="btn primary" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Confirm booking'}
          </button>
          <button
            type="reset"
            className="btn ghost"
            onClick={() => {
              setValues(buildInitialState(date))
              setErrors({})
              setStatusMessage(null)
            }}
            disabled={isSubmitting}
          >
            Clear form
          </button>
        </div>

        <p className="form-status" role="status" aria-live="polite">
          {statusMessage}
        </p>
      </form>
    </section>
  )
}

