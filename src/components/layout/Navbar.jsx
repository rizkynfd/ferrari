import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import MegaMenu from './MegaMenu'
import FerrariLogo from '../../assets/images/Logo/Ferrari Logo.png'
import './Navbar.css'

const navItems = [
  { label: 'Sports Cars', key: 'sports-cars', href: '/range' },
  { label: 'Collections', key: 'collections', href: '/collections' },
  { label: 'Experiences', key: 'experiences', href: '/experiences' },
  { label: 'About Us', key: 'about', href: '/about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const leaveTimer = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close on route change
  useEffect(() => {
    closeMega()
    setMobileOpen(false)
  }, [location.pathname])

  const openMega = () => {
    clearTimeout(leaveTimer.current)
    setMegaOpen(true)
  }

  const closeMega = () => {
    clearTimeout(leaveTimer.current)
    setMegaOpen(false)
  }

  const scheduleMegaClose = () => {
    clearTimeout(leaveTimer.current)
    leaveTimer.current = setTimeout(() => setMegaOpen(false), 300)
  }

  const cancelMegaClose = () => {
    clearTimeout(leaveTimer.current)
  }

  return (
    <>
      {/* ── Navbar ────────────────────────────────────────── */}
      <header
        className={`navbar ${scrolled && !megaOpen ? 'navbar--scrolled' : ''} ${megaOpen ? 'navbar--menu-open' : ''}`}
        onMouseLeave={scheduleMegaClose}
      >
        <div className="navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo" aria-label="Ferrari Home" onClick={closeMega}>
            <img src={FerrariLogo} alt="Ferrari Logo" className="ferrari-logo-img" />
          </Link>

          {/* Desktop Nav */}
          <nav className="navbar__nav" aria-label="Primary">
            <ul className="navbar__list">
              {navItems.map((item) => (
                <li
                  key={item.key}
                  className="navbar__item"
                  onMouseEnter={item.key === 'sports-cars' ? openMega : scheduleMegaClose}
                >
                  <Link
                    to={item.href}
                    className={`navbar__link ${
                      location.pathname === item.href ||
                      (item.href !== '/' && location.pathname.startsWith(item.href))
                        ? 'navbar__link--active'
                        : ''
                    }`}
                    onClick={closeMega}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile toggle */}
          <div className="navbar__utils">
            <button
              className="navbar__mobile-toggle"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span className={`hamburger ${mobileOpen ? 'hamburger--open' : ''}`}>
                <span /><span /><span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mega Menu — fully independent fixed overlay ────── */}
      {/* Uses position:fixed inset-0 — completely outside navbar stacking context */}
      <div
        className={`mega-menu-overlay ${megaOpen ? 'mega-menu-overlay--open' : ''}`}
        onMouseEnter={cancelMegaClose}
        onMouseLeave={scheduleMegaClose}
        aria-hidden={!megaOpen}
      >
        <MegaMenu onClose={closeMega} />
      </div>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${mobileOpen ? 'mobile-nav--open' : ''}`} aria-hidden={!mobileOpen}>
        <nav>
          <ul className="mobile-nav__list">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link to={item.href} className="mobile-nav__link" onClick={() => setMobileOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
