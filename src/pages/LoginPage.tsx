import { useState } from 'react'
import { Link } from 'react-router-dom'

type LoginValues = {
  identifier: string
  password: string
}

type LoginErrors = Partial<Record<keyof LoginValues, string>>

const initialValues: LoginValues = {
  identifier: '',
  password: ''
}

export function LoginPage() {
  const [values, setValues] = useState<LoginValues>(initialValues)
  const [errors, setErrors] = useState<LoginErrors>({})
  const [status, setStatus] = useState<string | null>(null)

  const validate = (nextValues: LoginValues): LoginErrors => {
    const nextErrors: LoginErrors = {}
    if (!nextValues.identifier.trim()) {
      nextErrors.identifier = 'Enter your UID, email, or phone number.'
    }
    if (nextValues.password.length === 0) {
      nextErrors.password = 'Password is required.'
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
    setStatus('Welcome back! You are now logged in.')
    setValues(initialValues)
  }

  const updateField = (key: keyof LoginValues, value: string) => {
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
      <section className="auth-card" aria-labelledby="login-heading">
        <header>
          <p className="eyebrow">Login</p>
          <h1 id="login-heading">Pick up your plans</h1>
          <p className="small-copy">Use your UID, email, or phone to access reservations.</p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="identifier">
            UID / Email / Phone*
            <input
              id="identifier"
              name="identifier"
              type="text"
              value={values.identifier}
              onChange={(event) => updateField('identifier', event.target.value)}
              required
              aria-describedby={errors.identifier ? 'identifier-error' : undefined}
              aria-invalid={Boolean(errors.identifier)}
            />
            {errors.identifier && (
              <p className="field-error" id="identifier-error" role="alert">
                {errors.identifier}
              </p>
            )}
          </label>

          <label htmlFor="login-password">
            Password*
            <input
              id="login-password"
              name="password"
              type="password"
              value={values.password}
              onChange={(event) => updateField('password', event.target.value)}
              required
              aria-describedby={errors.password ? 'login-password-error' : undefined}
              aria-invalid={Boolean(errors.password)}
            />
            {errors.password && (
              <p className="field-error" id="login-password-error" role="alert">
                {errors.password}
              </p>
            )}
          </label>

          <button type="submit" className="btn primary">
            Log in
          </button>
        </form>

        <p className="form-status" role="status">
          {status}
        </p>

        <p className="auth-toggle">
          Need an account? <Link to="/register">Create one</Link>
        </p>
      </section>
    </main>
  )
}


