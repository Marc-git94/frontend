import { NavLink, Outlet } from 'react-router-dom'

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')

function App() {
  return (
    <>
      <nav className="navbar navbar-expand bg-dark" data-bs-theme="dark">
        <div className="container">
          <NavLink className="navbar-brand" to="/">
            Botiga VR
          </NavLink>
          <div className="navbar-nav ms-auto">
            <NavLink className={linkClass} to="/" end>
              Inici
            </NavLink>
            <NavLink className={linkClass} to="/login">
              Iniciar sessió
            </NavLink>
            <NavLink className={linkClass} to="/register">
              Registre
            </NavLink>
          </div>
        </div>
      </nav>
      <main className="container py-4">
        <Outlet />
      </main>
    </>
  )
}

export default App
