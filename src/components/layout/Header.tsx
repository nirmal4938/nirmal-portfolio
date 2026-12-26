import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { Theme } from '../../hooks/useTheme'
import { ThemeToggle } from '../shared/ThemeToggle'

type HeaderProps = {
  items: readonly { label: string; id: string }[]
  activeSection: string
  theme: Theme
  onToggleTheme: () => void
}

export function Header({
  items,
  activeSection,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const anchorBase = location.pathname === '/' ? '#' : '/#'

  useEffect(() => {
    const closeOnWideViewport = () => {
      if (window.innerWidth > 768) setMenuOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('resize', closeOnWideViewport)
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      window.removeEventListener('resize', closeOnWideViewport)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a
          className="site-brand"
          href={location.pathname === '/' ? '#home' : '/#home'}
          onClick={closeMenu}
        >
          <span>Nirmal Kumar</span>
          <small>Software Engineer</small>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation ${menuOpen ? 'primary-navigation--open' : ''}`}
          aria-label="Primary"
        >
          <div className="primary-navigation__links">
            {items.map((item) => (
              <a
                key={item.id}
                href={`${anchorBase}${item.id}`}
                className={activeSection === item.id ? 'is-active' : ''}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="primary-navigation__actions">
            <a
              className="resume-action"
              href="/Nirmal-Kumar-Resume.txt"
              download
              onClick={closeMenu}
            >
              Download Resume
            </a>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </nav>
      </div>
    </header>
  )
}
