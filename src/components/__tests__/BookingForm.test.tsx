import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BookingForm } from '../BookingForm'

const createProps = () => ({
  availableTimes: ['17:00', '17:30'],
  isLoadingTimes: false,
  date: '2025-11-19',
  onDateChange: vi.fn(),
  onSubmitBooking: vi.fn().mockResolvedValue(undefined)
})

describe('BookingForm', () => {
  it('renders all primary fields', () => {
    render(<BookingForm {...createProps()} />)

    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^date/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/guests/i)).toBeInTheDocument()
  })

  it('surfaces validation errors when fields are empty', async () => {
    const user = userEvent.setup()
    const props = createProps()
    render(<BookingForm {...props} availableTimes={['19:00']} />)

    await user.click(screen.getByRole('button', { name: /confirm booking/i }))

    expect(await screen.findByText(/first name with at least 2 letters/i)).toBeInTheDocument()
    expect(screen.getByText(/provide a valid email/i)).toBeInTheDocument()
    expect(props.onSubmitBooking).not.toHaveBeenCalled()
  })

  it('submits valid reservation data', async () => {
    const user = userEvent.setup()
    const onSubmitBooking = vi.fn().mockResolvedValue(undefined)
    const onDateChange = vi.fn()

    render(
      <BookingForm {...createProps()} onSubmitBooking={onSubmitBooking} onDateChange={onDateChange} availableTimes={['18:00']} />
    )

    await user.type(screen.getByLabelText(/first name/i), 'Sam')
    await user.type(screen.getByLabelText(/last name/i), 'Rivera')
    await user.type(screen.getByLabelText(/email/i), 'sam@example.com')
    await user.type(screen.getByLabelText(/phone/i), '1234567890')

    const dateInput = screen.getByLabelText(/^date/i) as HTMLInputElement
    await user.clear(dateInput)
    await user.type(dateInput, '2025-12-12')

    await user.selectOptions(screen.getByLabelText(/time/i), '18:00')
    await user.clear(screen.getByLabelText(/guests/i))
    await user.type(screen.getByLabelText(/guests/i), '4')
    await user.type(screen.getByLabelText(/special requests/i), 'Window seat please')

    await user.click(screen.getByRole('button', { name: /confirm booking/i }))

    expect(onDateChange).toHaveBeenCalledWith('2025-12-12')
    expect(onSubmitBooking).toHaveBeenCalledWith(
      expect.objectContaining({
        firstName: 'Sam',
        lastName: 'Rivera',
        reservationDate: '2025-12-12',
        reservationTime: '18:00',
        guestCount: 4
      })
    )
  })
})

