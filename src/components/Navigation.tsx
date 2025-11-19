export function Navigation() {
  return (
    <header className="site-header">
      <a className="logo" href="/" aria-label="Little Lemon home">
        Little Lemon
      </a>
      <nav aria-label="Primary">
        <ul>
          <li>
            <a href="#booking-heading">Book a table</a>
          </li>
          <li>
            <a href="#summary-heading">Upcoming reservations</a>
          </li>
          <li>
            <a href="https://littlelemonrestaurant.com" target="_blank" rel="noreferrer">
              Menu
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

