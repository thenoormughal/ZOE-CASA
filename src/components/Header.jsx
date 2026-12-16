
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, X } from 'lucide-react'

const navigation = [
  { title: 'Home', to: '/#imagine' },
  { title: 'Services', to: '/#services' },
  { title: 'Projects', to: '/#explore' },
  { title: 'BTS', to: '/bts' },
  { title: 'About', to: '/about' },
]

const fullNavigation = [
  ...navigation,
  { title: 'Feel', to: '/#feel' },
  { title: "Let's Talk", to: '/#create' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const handleNavigation = (to) => {
    setMenuOpen(false)

    if (to === location.pathname + location.hash) {
      const id = to.split('#')[1]

      if (id) {
        requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({
            behavior: window.matchMedia(
              '(prefers-reduced-motion: reduce)'
            ).matches ? 'auto' : 'smooth',
          })
        })
      }
    }
  }

  const isActive = (to) => {
    if (to === '/#imagine') {
      return location.pathname === '/' &&
        (!location.hash || location.hash === '#imagine')
    }

    if (to === '/#explore' &&
        location.pathname.startsWith('/projects/')) {
      return true
    }

    return to === location.pathname + location.hash
  }

  return (
    <>
      <header className="site-header">
        <Link
          to="/#imagine"
          className="header-logo"
          onClick={() => handleNavigation('/#imagine')}
        >
          zoe casa.
        </Link>

        <nav
          className="header-desktop-nav"
          aria-label="Desktop navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={isActive(item.to) ? 'active' : ''}
              aria-current={isActive(item.to) ? 'page' : undefined}
              onClick={() => handleNavigation(item.to)}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link
            to="/#create"
            className="header-contact"
            onClick={() => handleNavigation('/#create')}
          >
            Let's Talk
            <ArrowUpRight size={15} />
          </Link>

          <button
            type="button"
            className="menu-trigger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
          >
            <span className="menu-trigger-label">
              {menuOpen ? 'Close' : 'Menu'}
            </span>

            {menuOpen ? (
              <X size={22} />
            ) : (
              <span className="menu-lines">
                <span />
                <span />
              </span>
            )}
          </button>
        </div>
      </header>

      <nav
        id="site-navigation"
        className={`navigation-overlay ${menuOpen ? 'is-open' : ''}`}
        aria-label="Full navigation"
        inert={!menuOpen}
        data-lenis-prevent
      >
        <div className="navigation-content">
          <span className="navigation-label">
            ZOE CASA / THE EXPERIENCE
          </span>

          <div className="navigation-links">
            {fullNavigation.map((item, index) => (
              <Link
                key={item.to}
                to={item.to}
                style={{ '--item-index': index }}
                onClick={() => handleNavigation(item.to)}
              >
                <span className="navigation-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span>{item.title}.</span>

                <ArrowUpRight className="navigation-arrow" />
              </Link>
            ))}
          </div>

          <div className="navigation-footer">
            <div>
              <p>INTERIOR DESIGN & TURNKEY EXECUTION</p>
              <p>KARACHI, PAKISTAN</p>
            </div>

            <div className="navigation-socials">
              <a
                href="https://www.instagram.com/zoecasa.pk/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram ↗
              </a>

              <a
                href="https://wa.me/923023815581"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp ↗
              </a>

              <a href="mailto:info.zoecasa@gmail.com">
                Email ↗
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
