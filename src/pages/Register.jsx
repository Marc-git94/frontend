import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import { ApiError, registerUser } from '../services/api.js'
import { useAuth } from '../context/useAuth.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validate = (values) => {
  const errors = {}
  if (values.name.trim().length < 2) {
    errors.name = 'El nom ha de tenir mínim 2 caràcters'
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Introdueix un email vàlid'
  }
  if (values.password.length < 12) {
    errors.password = 'La contrasenya ha de tenir mínim 12 caràcters'
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Les contrasenyes no coincideixen'
  }
  return errors
}

function Register() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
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
      await registerUser({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password
      })
      navigate('/login', {
        state: { registered: true, email: values.email.trim() }
      })
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setErrors({ email: 'Aquest email ja està registrat' })
      } else if (error instanceof ApiError && error.status === 422) {
        const fieldErrors = {}
        error.details.forEach((detail) => {
          fieldErrors[detail.field] = detail.message
        })
        setErrors(fieldErrors)
      } else {
        setServerError(error.message)
      }
    } finally {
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
                  <i className="bi bi-person-plus"></i>
                </div>
                <h1 className="h3 fw-bold">Crea el teu compte</h1>
                <p className="text-secondary mb-0">
                  Uneix-te a la botiga de realitat virtual
                </p>
              </div>

              {serverError && (
                <div className="alert alert-danger" role="alert">
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <FormField
                  id="name"
                  name="name"
                  label="Nom"
                  type="text"
                  autoComplete="name"
                  placeholder="El teu nom"
                  value={values.name}
                  onChange={handleChange}
                  error={errors.name}
                />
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
                  autoComplete="new-password"
                  placeholder="Mínim 12 caràcters"
                  value={values.password}
                  onChange={handleChange}
                  error={errors.password}
                />
                <FormField
                  id="confirmPassword"
                  name="confirmPassword"
                  label="Repeteix la contrasenya"
                  type="password"
                  autoComplete="new-password"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  error={errors.confirmPassword}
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
                      Creant el compte...
                    </>
                  ) : (
                    'Crear compte'
                  )}
                </button>
              </form>

              <p className="text-center text-secondary mt-4 mb-0">
                Ja tens compte? <Link to="/login">Inicia sessió</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
