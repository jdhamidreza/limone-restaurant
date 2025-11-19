export type SeatingPreference = 'indoor' | 'outdoor' | 'rooftop'

export type Occasion =
  | 'birthday'
  | 'anniversary'
  | 'engagement'
  | 'business'
  | 'other'

export interface BookingInput {
  firstName: string
  lastName: string
  email: string
  phone: string
  reservationDate: string
  reservationTime: string
  guestCount: number
  seating: SeatingPreference
  occasion: Occasion
  requests: string
}

export interface Booking extends BookingInput {
  id: string
  status: 'confirmed' | 'waitlist'
  createdAt: string
  reference: string
}

