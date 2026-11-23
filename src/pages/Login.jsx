import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import { ApiError } from '../services/api.js'
import { useAuth } from '../context/useAuth.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validate = (values) => {
  const errors = {}
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Introdueix un email vàlid'
  }
  if (values.password === '') {
    errors.password = 'Introdueix la contrasenya'
  }
  return errors
}

function Login() {
  const { isAuthenticated, login } = useAuth()
  const location = useLocation()
  const registered = Boolean(location.state && location.state.registered)
  const [values, setValues] = useState({
    email: (location.state && location.state.email) || '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) return <Navigate to="/" replace />

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setServerError('')

    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setLoading(true)
    try {
      await login(values.email.trim(), values.password)
    } catch (error) {
      if (error instanceof ApiError && error.status === 422) {
        const fieldErrors = {}
        error.details.forEach((detail) => {
          fieldErrors[detail.field] = detail.message
        })
        setErrors(fieldErrors)
      } else {
        setServerError(error.message)
      }
      setLoading(false)
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6 col-xl-5">
          <div className="card auth-card border-0 shadow">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <div className="auth-icon mb-3">
                  <i className="bi bi-box-arrow-in-right"></i>
                </div>
                <h1 className="h3 fw-bold">Benvingut de nou</h1>
                <p className="text-secondary mb-0">
                  Inicia sessió per continuar
                </p>
              </div>

              {registered && (
                <div className="alert alert-success" role="alert">
                  Compte creat correctament. Ja pots iniciar sessió.
                </div>
              )}

              {serverError && (
                <div className="alert alert-danger" role="alert">
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <FormField
                  id="email"
                  name="email"
                  label="Correu electrònic"
                  type="email"
                  autoComplete="email"
                  placeholder="nom@exemple.com"
                  value={values.email}
                  onChange={handleChange}
                  error={errors.email}
                />
                <FormField
                  id="password"
                  name="password"
                  label="Contrasenya"
                  type="password"
                  autoComplete="current-password"
                  value={values.password}
                  onChange={handleChange}
                  error={errors.password}
                />

                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 mt-2"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        aria-hidden="true"
                      ></span>
                      Entrant...
                    </>
                  ) : (
                    'Iniciar sessió'
                  )}
                </button>
              </form>

              <p className="text-center text-secondary mt-4 mb-0">
                Encara no tens compte? <Link to="/register">Registra't</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
