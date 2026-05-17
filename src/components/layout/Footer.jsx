import { Link } from 'react-router-dom'
import './Footer.css'

const footerLinks = {
  'Sports Cars': [
    { label: '488 Pista', href: '/range/488-pista' },
    { label: 'Ferrari F40', href: '/range/f40' },
    { label: 'LaFerrari Aperta', href: '/range/laferrari-aperta' },
    { label: 'All Models', href: '/range' },
  ],
  Company: [
    { label: 'About Ferrari', href: '/about' },
    { label: 'Heritage', href: '/about#heritage' },
    { label: 'Experiences', href: '/experiences' },
    { label: 'Collections', href: '/collections' },
  ],
  Services: [
    { label: 'Financial Services', href: '#' },
    { label: 'Approved Pre-Owned', href: '#' },
    { label: 'Owners', href: '#' },
    { label: 'Find a Dealer', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Legal Notices', href: '#' },
    { label: 'Contact Us', href: '#' },
  ],
}

import FerrariLogo from '../../assets/images/Logo/Ferrari Logo.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* Top: Logo + tagline */}
        <div className="footer__top">
          <Link to="/" className="footer__logo" aria-label="Ferrari Home">
            <img src={FerrariLogo} alt="Ferrari Logo" className="footer__logo-img" />
          </Link>
          <p className="footer__tagline">We are the Prancing Horse.</p>
        </div>

        {/* Hairline */}
        <div className="hairline" />

        {/* Link columns */}
        <div className="footer__links">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer__col">
              <h3 className="footer__col-title">{category}</h3>
              <ul className="footer__col-list">
                {links.map((link) => (
                  <li key={`${category}-${link.label}`}>
                    <Link to={link.href} className="footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Hairline */}
        <div className="hairline" />

        {/* Bottom row */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Ferrari N.V. All rights reserved.
          </p>
          <p className="footer__disclaimer">
            Specifications are subject to change without notice.
          </p>
        </div>
      </div>
    </footer>
  )
}
