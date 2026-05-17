import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { models, getHeroImage, getGallery } from '../data/models'
import SpecBand from '../components/sections/SpecBand'
import CtaBand from '../components/sections/CtaBand'
import { useReveal } from '../hooks/useReveal'
import './ModelDetail.css'

export default function ModelDetail() {
  const { modelSlug } = useParams()
  const navigate = useNavigate()
  const model = models.find((m) => m.slug === modelSlug)
  const [activeImg, setActiveImg] = useState(0)
  const ref = useReveal()

  useEffect(() => {
    if (!model) { navigate('/range', { replace: true }); return }
    document.title = `${model.name} — Ferrari`
    window.scrollTo(0, 0)
    setActiveImg(0)
  }, [modelSlug, model])

  if (!model) return null

  const heroImage = getHeroImage(model)
  const gallery   = getGallery(model)

  return (
    <div className="model-detail" ref={ref}>
      {/* ── Cinematic Hero ── */}
      <header className="model-detail__hero">
        <img
          src={heroImage}
          alt={model.heroImageAlt}
          className="model-detail__hero-img"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
        <div className="model-detail__hero-overlay" />
        <div className="model-detail__hero-content">
          <nav className="model-detail__breadcrumb" aria-label="Breadcrumb">
            <Link to="/range" className="model-detail__back">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              All Models
            </Link>
          </nav>
          <span className="model-detail__badge section-label reveal">{model.badge}</span>
          <h1 className="model-detail__title reveal reveal-delay-1">{model.name}</h1>
          <p className="model-detail__tagline reveal reveal-delay-2">{model.tagline}</p>
        </div>
      </header>

      {/* ── Spec Band ── */}
      <SpecBand specs={model.specs} label="Technical Data" />

      {/* ── Description ── */}
      <section className="model-detail__about container">
        <div className="model-detail__about-inner reveal">
          <span className="section-label">About the {model.name}</span>
          <p className="model-detail__desc">{model.description}</p>
        </div>
      </section>

      {/* ── Gallery ── */}
      {gallery.length > 0 && (
        <section className="model-detail__gallery" aria-label="Model Gallery">
          <div className="model-detail__gallery-main">
            <img
              src={gallery[activeImg]}
              alt=""
              className="model-detail__gallery-main-img"
              onError={(e) => {
                e.currentTarget.style.opacity = '0'
              }}
            />
          </div>
          <div className="container model-detail__thumbs">
            {gallery.map((img, i) => (
              <button
                key={i}
                className={`model-detail__thumb ${i === activeImg ? 'model-detail__thumb--active' : ''}`}
                onClick={() => setActiveImg(i)}
                aria-label={`View image ${i + 1}`}
                aria-pressed={i === activeImg}
              >
                <img src={img} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <CtaBand
        title={`Experience the ${model.name}.`}
        cta={{ label: 'Find a Dealer', href: '#' }}
      />
    </div>
  )
}
