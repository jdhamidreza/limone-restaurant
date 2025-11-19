import { Link, NavLink } from 'react-router-dom'

const buildNavClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'nav-link active' : 'nav-link'

export function Navigation() {
  return (
    <header className="site-header">
      <Link className="logo" to="/" aria-label="Little Lemon home">
        <img src="/images/little-lemon-logo.svg" alt="" aria-hidden="true" className="logo-mark" />
        <span className="logo-text">Little Lemon</span>
      </Link>
      <nav aria-label="Primary" className="primary-nav">
        <ul>
          <li>
            <NavLink to="/" end className={buildNavClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/menu" className={buildNavClass}>
              Menu
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={buildNavClass}>
              About us
            </NavLink>
          </li>
          <li>
            <NavLink to="/reserve" className={buildNavClass}>
              Reserve
            </NavLink>
          </li>
          <li>
            <Link to="/reserve#summary-heading" className="nav-link">
              Upcoming reservations
            </Link>
          </li>
        </ul>
      </nav>
      <div className="auth-actions">
        <Link to="/login" className="btn ghost small">
          Login
        </Link>
        <Link to="/register" className="btn primary small">
          Register
        </Link>
      </div>
    </header>
  )
}

