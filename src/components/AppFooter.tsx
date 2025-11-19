export function AppFooter() {
  return (
    <footer className="site-footer">
      <small>&copy; {new Date().getFullYear()} Little Lemon. Crafted for the Meta Front-End Developer Capstone.</small>
      <small>
        Built with React, Vite, and Vitest. Contact{' '}
        <a href="mailto:reservations@littlelemon.com">reservations@littlelemon.com</a>
      </small>
    </footer>
  )
}

