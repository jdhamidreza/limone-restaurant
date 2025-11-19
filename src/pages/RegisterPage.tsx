import { useState } from 'react'
import { Link } from 'react-router-dom'

type RegisterValues = {
  fullName: string
  email: string
  phone: string
  password: string
}

type RegisterErrors = Partial<Record<keyof RegisterValues, string>>

const initialValues: RegisterValues = {
  fullName: '',
  email: '',
  phone: '',
  password: ''
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?\d{10,15}$/
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/

export function RegisterPage() {
  const [values, setValues] = useState<RegisterValues>(initialValues)
  const [errors, setErrors] = useState<RegisterErrors>({})
  const [status, setStatus] = useState<string | null>(null)

  const validate = (nextValues: RegisterValues): RegisterErrors => {
    const nextErrors: RegisterErrors = {}

    if (!nextValues.fullName.trim()) {
      nextErrors.fullName = 'Please tell us your full name.'
    }

    if (!emailPattern.test(nextValues.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!phonePattern.test(nextValues.phone)) {
      nextErrors.phone = 'Phone should contain 10-15 digits. Include country code if needed.'
    }

    if (!passwordPattern.test(nextValues.password)) {
      nextErrors.password = 'Use 8+ chars with upper, lower, number, and symbol.'
    }

    return nextErrors
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus(null)
    const validation = validate(values)
    setErrors(validation)
    if (Object.keys(validation).length > 0) {
      return
    }
    setStatus('Welcome aboard! Your Little Lemon account is ready.')
    setValues(initialValues)
  }

  const updateField = (key: keyof RegisterValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-heading">
        <header>
          <p className="eyebrow">Create account</p>
          <h1 id="register-heading">Reserve faster</h1>
          <p className="small-copy">Save your contact info for future bookings.</p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="fullName">
            Full name*
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={values.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              required
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              aria-invalid={Boolean(errors.fullName)}
            />
            {errors.fullName && (
              <p className="field-error" id="fullName-error" role="alert">
                {errors.fullName}
              </p>
            )}
          </label>

          <label htmlFor="register-email">
            Email address*
            <input
              id="register-email"
              name="email"
              type="email"
              value={values.email}
              onChange={(event) => updateField('email', event.target.value)}
              required
              aria-describedby={errors.email ? 'register-email-error' : undefined}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <p className="field-error" id="register-email-error" role="alert">
                {errors.email}
              </p>
            )}
          </label>

          <label htmlFor="phone">
            Phone number*
            <input
              id="phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              required
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              aria-invalid={Boolean(errors.phone)}
              placeholder="+1 312 555 0101"
            />
            {errors.phone && (
              <p className="field-error" id="phone-error" role="alert">
                {errors.phone}
              </p>
            )}
          </label>

          <label htmlFor="register-password">
            Password*
            <input
              id="register-password"
              name="password"
              type="password"
              value={values.password}
              onChange={(event) => updateField('password', event.target.value)}
              required
              aria-describedby={errors.password ? 'register-password-error' : undefined}
              aria-invalid={Boolean(errors.password)}
              placeholder="Use 8+ characters"
            />
            {errors.password && (
              <p className="field-error" id="register-password-error" role="alert">
                {errors.password}
              </p>
            )}
          </label>

          <button type="submit" className="btn primary">
            Create account
          </button>
        </form>

        <p className="form-status" role="status">
          {status}
        </p>

        <p className="auth-toggle">
          Already booked with us? <Link to="/login">Log in instead</Link>
        </p>
      </section>
    </main>
  )
}


