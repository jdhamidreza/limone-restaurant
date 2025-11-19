import type { BookingInput } from '../types/booking'

export type BookingErrors = Partial<Record<keyof BookingInput, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i
const phonePattern = /^[0-9+\-\s]{7,}$/

function isPastDate(date: string) {
  if (!date) return true
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const candidate = new Date(date)
  return candidate.getTime() < today.getTime()
}

export function validateBooking(values: BookingInput): BookingErrors {
  const errors: BookingErrors = {}

  if (!values.firstName.trim() || values.firstName.trim().length < 2) {
    errors.firstName = 'Enter a first name with at least 2 letters.'
  }

  if (!values.lastName.trim() || values.lastName.trim().length < 2) {
    errors.lastName = 'Enter a surname with at least 2 letters.'
  }

  if (!emailPattern.test(values.email)) {
    errors.email = 'Provide a valid email so we can send the confirmation.'
  }

  if (!phonePattern.test(values.phone)) {
    errors.phone = 'Add a phone number with digits only.'
  }

  if (!values.reservationDate) {
    errors.reservationDate = 'Choose a reservation date.'
  } else if (isPastDate(values.reservationDate)) {
    errors.reservationDate = 'Bookings must be made for today or later.'
  }

  if (!values.reservationTime) {
    errors.reservationTime = 'Pick a seating time.'
  }

  if (values.guestCount < 1 || values.guestCount > 12) {
    errors.guestCount = 'Guest count must be between 1 and 12.'
  }

  if (values.requests.length > 300) {
    errors.requests = 'Special requests are limited to 300 characters.'
  }

  return errors
}

export function hasErrors(errors: BookingErrors) {
  return Object.keys(errors).length > 0
}

