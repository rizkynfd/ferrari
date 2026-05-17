import { useReveal } from '../../hooks/useReveal'
import { models, getHeroImage } from '../../data/models'
import EditorialCard from '../cards/EditorialCard'
import './EditorialGrid.css'

export default function EditorialGrid() {
  const ref = useReveal()

  return (
    <section className="ed-grid" ref={ref} aria-label="Sport Cars">
      <div className="ed-grid__header container">
        <span className="section-label reveal">Sports Cars</span>
        <h2 className="ed-grid__heading reveal reveal-delay-1">The Range</h2>
      </div>

      <div className="ed-grid__cards">
        {models.map((model, i) => (
          <div key={model.id} className={`ed-grid__item reveal reveal-delay-${Math.min(i + 1, 4)}`}>
            <EditorialCard
              image={getHeroImage(model)}
              imageAlt={model.heroImageAlt}
              label={model.badge}
              title={model.name}
              description={model.tagline}
              cta={{ label: 'Discover', href: `/range/${model.slug}` }}
              dark={true}
              tall={i === 0}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
