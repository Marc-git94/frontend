import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from './context/useAuth.js'

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')

function App() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand bg-dark sticky-top" data-bs-theme="dark">
        <div className="container">
          <NavLink className="navbar-brand fw-bold" to="/">
            <i className="bi bi-headset-vr me-2"></i>
            Botiga VR
          </NavLink>
          <div className="navbar-nav ms-auto align-items-center">
            <NavLink className={linkClass} to="/" end>
              Inici
            </NavLink>
            {isAuthenticated ? (
              <>
                <span className="navbar-text ms-2 me-3">
                  Hola, <strong>{user.name}</strong>
                </span>
                <button
                  type="button"
                  className="btn btn-outline-light btn-sm"
                  onClick={handleLogout}
                >
                  Tancar sessió
                </button>
              </>
            ) : (
              <>
                <NavLink className={linkClass} to="/login">
                  Iniciar sessió
                </NavLink>
                <Link className="btn btn-primary btn-sm ms-2" to="/register">
                  Registre
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="bg-dark text-secondary py-4 mt-5">
        <div className="container d-flex flex-wrap justify-content-between gap-2">
          <span>
            <i className="bi bi-headset-vr me-2"></i>Botiga VR
          </span>
          <small>© 2026 Botiga VR. Projecte de pràctiques.</small>
        </div>
      </footer>
    </div>
  )
}

export default App
