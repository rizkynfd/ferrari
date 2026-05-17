import { useEffect } from 'react'
import { models } from '../data/models'
import ModelCard from '../components/cards/ModelCard'
import { useReveal } from '../hooks/useReveal'
import './Range.css'

export default function Range() {
  const ref = useReveal()

  useEffect(() => {
    document.title = 'Sports Cars — Ferrari Range'
  }, [])

  return (
    <div className="range-page" ref={ref}>
      {/* Page hero */}
      <header className="range-page__hero">
        <div className="container">
          <span className="section-label reveal">Ferrari Sports Cars</span>
          <h1 className="range-page__title reveal reveal-delay-1">The Range</h1>
          <p className="range-page__subtitle reveal reveal-delay-2">
            Every Ferrari is born from a relentless pursuit of performance, precision, and passion.
            Find the model that speaks to you.
          </p>
        </div>
        <div className="range-page__hero-line reveal" />
      </header>

      {/* Model grid */}
      <section className="container range-page__grid">
        {models.map((model, i) => (
          <div key={model.id} className={`reveal reveal-delay-${Math.min(i + 1, 4)}`}>
            <ModelCard model={model} />
          </div>
        ))}
      </section>
    </div>
  )
}
