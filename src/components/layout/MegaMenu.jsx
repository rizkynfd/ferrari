import { useState } from 'react'
import { Link } from 'react-router-dom'
import { models, megaMenuModels, getHeroImage } from '../../data/models'
import './MegaMenu.css'

export default function MegaMenu({ onMouseEnter, onMouseLeave, onClose }) {
  const [hoveredModel, setHoveredModel] = useState(megaMenuModels[0])
  const activeModel = models.find((m) => m.slug === hoveredModel.slug)

  return (
    <div
      className="mega-menu"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="dialog"
      aria-label="Sports Cars navigation"
    >
      <button className="mega-menu__close" onClick={onClose} aria-label="Close menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <div className="mega-menu__inner">
        {/* Panel 1 — Categories */}
        <div className="mega-menu__panel mega-menu__panel--categories">
          <span className="mega-menu__section-label">Sports Cars</span>
          <ul className="mega-menu__cat-list">
            {[
              { label: 'All Models', href: '/range' },
              { label: 'Pre-Owned', href: '/preowned' },
              { label: 'Classiche', href: '/classiche' },
            ].map((cat) => (
              <li key={cat.href}>
                <Link to={cat.href} className="mega-menu__cat-link" onClick={onClose}>
                  {cat.label}
                  <svg className="mega-menu__cat-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Panel 2 — Model list */}
        <div className="mega-menu__panel mega-menu__panel--models">
          <span className="mega-menu__section-label">Range</span>
          <ul className="mega-menu__model-list">
            {megaMenuModels.map((m) => (
              <li key={m.slug}>
                <Link
                  to={`/range/${m.slug}`}
                  className={`mega-menu__model-link ${hoveredModel.slug === m.slug ? 'mega-menu__model-link--active' : ''}`}
                  onMouseEnter={() => setHoveredModel(m)}
                  onClick={onClose}
                >
                  {m.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Panel 3 — Preview */}
        <div className="mega-menu__panel mega-menu__panel--preview">
          {activeModel && (
            <>
              <div className="mega-menu__preview-image-wrap">
                <img
                  src={getHeroImage(activeModel)}
                  alt={activeModel.heroImageAlt}
                  className="mega-menu__preview-image"
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
                <div className="mega-menu__preview-overlay">
                  <span className="mega-menu__preview-badge">{activeModel.badge}</span>
                  <p className="mega-menu__preview-name">{activeModel.name}</p>
                </div>
              </div>
              <div className="mega-menu__preview-ctas">
                <Link to={`/range/${activeModel.slug}`} className="btn btn--primary" onClick={onClose}>
                  Discover More
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
