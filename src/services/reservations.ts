import type { Booking, BookingInput } from '../types/booking'

const BASE_TIMES = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00']

const BUSY_DATES = new Set(['2025-11-24', '2025-12-24', '2025-12-31'])

function pseudoRandom(seed: number) {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

function deriveTimes(date: string): string[] {
  if (!date) return []
  const day = new Date(date)
  if (Number.isNaN(day.getTime())) return []

  let slots = [...BASE_TIMES]

  const isWeekend = [0, 6].includes(day.getUTCDay())
  if (isWeekend) {
    slots.push('21:30', '22:00')
  }

  if (BUSY_DATES.has(date)) {
    slots = slots.filter((_, index) => index % 2 === 0)
  } else {
    const noise = pseudoRandom(day.getUTCDate()) // vary by day of month
    const dropIndex = Math.floor(noise * slots.length)
    slots = slots.filter((_, idx) => idx !== dropIndex)
  }

  return slots
}

function wait(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

export async function fetchAvailableTimes(date: string): Promise<string[]> {
  await wait(150)
  return deriveTimes(date)
}

function generateReference() {
  return `LL-${Date.now().toString(36).slice(-4).toUpperCase()}-${Math.floor(Math.random() * 90 + 10)}`
}

export async function submitReservation(input: BookingInput): Promise<Booking> {
  await wait(400)
  const isBusy = BUSY_DATES.has(input.reservationDate)

  return {
    ...input,
    id: globalThis.crypto?.randomUUID?.() ?? `temp-${Math.random().toString(36).slice(2, 8)}`,
    status: isBusy ? 'waitlist' : 'confirmed',
    createdAt: new Date().toISOString(),
    reference: generateReference()
  }
}

