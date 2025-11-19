export function AppFooter() {
  return (
    <footer className="site-footer">
      <small>&copy; {new Date().getFullYear()} Little Lemon. All rights reserved.</small>
      <small>
        Built with React, Vite, and Vitest. Contact{' '}
        <a href="mailto:reservations@littlelemon.com">reservations@littlelemon.com</a>
      </small>
    </footer>
  )
}

