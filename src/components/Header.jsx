
import { useEffect, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

const navigation = [
  { number: '01', title: 'Imagine.', id: 'imagine' },
  { number: '02', title: 'Explore.', id: 'explore' },
  { number: '03', title: 'Feel.', id: 'feel' },
  { number: '04', title: 'Create.', id: 'create' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const navigateTo = (event, id) => {
    event.preventDefault()
    setMenuOpen(false)

    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches ? 'auto' : 'smooth',
    })
  }

  return (
    <>
      <header className="site-header">
        <a
          href="#imagine"
          className="header-logo"
          onClick={(event) => navigateTo(event, 'imagine')}
        >
          zoe casa.
        </a>

        <span className="header-studio">
          Independent Interior Design Studio
        </span>

        <button
          className="menu-trigger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
        >
          {menuOpen ? 'Close' : 'Menu'}

          {menuOpen ? (
            <X size={20} />
          ) : (
            <span className="menu-lines">
              <span />
              <span />
            </span>
          )}
        </button>
      </header>

      <nav
        id="site-navigation"
        className={`navigation-overlay ${menuOpen ? 'is-open' : ''}`}
        aria-label="Main navigation"
        inert={!menuOpen}
      >
        <div className="navigation-content">
          <span className="navigation-label">
            ZOE CASA / THE EXPERIENCE
          </span>

          <div className="navigation-links">
            {navigation.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                style={{ '--item-index': index }}
                onClick={(event) => navigateTo(event, item.id)}
              >
                <span className="navigation-number">
                  {item.number}
                </span>

                <span>{item.title}</span>

                <ArrowUpRight className="navigation-arrow" />
              </a>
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
