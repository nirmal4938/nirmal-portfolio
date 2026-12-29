import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { githubProfile, navigation } from '../data/site'

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="shell site-header__inner">
          <Link className="wordmark" to="/" aria-label="Nirmal Kumar, home">
            <span>Nirmal Kumar</span>
            <small>Full-Stack Software Engineer</small>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <span aria-hidden="true">{menuOpen ? '−' : '+'}</span>
          </button>
          <nav
            id="primary-navigation"
            className={`primary-nav${menuOpen ? ' is-open' : ''}`}
            aria-label="Primary navigation"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `primary-nav__link${isActive ? ' is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.number}</span>{item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <Outlet />
      <footer className="site-footer">
        <div className="shell site-footer__main">
          <div>
            <Link className="footer-wordmark" to="/">Nirmal Kumar</Link>
            <p>Full-Stack Software Engineer</p>
            <a href={githubProfile} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.slice(1).map((item) => (
              <Link key={item.to} to={item.to}>{item.label}</Link>
            ))}
          </nav>
          <p className="site-footer__copyright">© {new Date().getFullYear()} Nirmal Kumar</p>
        </div>
      </footer>
    </div>
  )
}
