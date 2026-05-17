import { Link } from 'react-router-dom'
import { getHeroImage } from '../../data/models'
import './ModelCard.css'

export default function ModelCard({ model }) {
  const heroImage = getHeroImage(model)

  return (
    <Link to={`/range/${model.slug}`} className="model-card" aria-label={`View ${model.name}`}>
      <div className="model-card__media">
        <img
          src={heroImage}
          alt={model.heroImageAlt}
          className="model-card__img"
          loading="lazy"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
        <div className="model-card__placeholder">
          <span className="model-card__placeholder-name">{model.name}</span>
        </div>
      </div>

      <div className="model-card__body">
        <div className="model-card__meta">
          <span className="model-card__badge section-label">{model.badge}</span>
        </div>
        <h3 className="model-card__name">{model.name}</h3>
        <p className="model-card__tagline">{model.tagline}</p>
        <div className="model-card__spec">
          <span className="model-card__spec-value">{model.specs[0].value}</span>
          <span className="model-card__spec-unit">{model.specs[0].unit}</span>
          <span className="model-card__spec-label">{model.specs[0].label}</span>
        </div>
      </div>
      <div className="model-card__line" aria-hidden="true" />
    </Link>
  )
}
