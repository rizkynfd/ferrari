import { Link } from 'react-router-dom'
import DiscoverLink from '../ui/DiscoverLink'
import './EditorialCard.css'

/**
 * Full-bleed editorial card — image fills the card, text overlays the bottom.
 * Used in 2-column flush grids (no gap between cards).
 *
 * Props:
 *   image       — img src
 *   imageAlt    — alt text
 *   label       — section-label (uppercase small text)
 *   title       — main headline
 *   description — optional body text
 *   cta         — { label, href }
 *   dark        — boolean (default true, false = light band)
 *   tall        — boolean (taller card variant)
 */
export default function EditorialCard({
  image,
  imageAlt = '',
  label,
  title,
  description,
  cta,
  dark = true,
  tall = false,
  className = '',
}) {
  return (
    <article className={`ed-card ${dark ? 'ed-card--dark' : 'ed-card--light'} ${tall ? 'ed-card--tall' : ''} ${className}`}>
      {/* Media */}
      <div className="ed-card__media">
        {image ? (
          <img src={image} alt={imageAlt} className="ed-card__img" loading="lazy" />
        ) : (
          <div className="ed-card__placeholder">
            <div className="ed-card__placeholder-pattern" />
          </div>
        )}
      </div>

      {/* Overlay content */}
      <div className="ed-card__body">
        {label && <span className="ed-card__label section-label">{label}</span>}
        <h2 className="ed-card__title">{title}</h2>
        {description && <p className="ed-card__desc">{description}</p>}
        {cta && (
          <div className="ed-card__cta">
            <DiscoverLink to={cta.href}>{cta.label}</DiscoverLink>
          </div>
        )}
      </div>
    </article>
  )
}
