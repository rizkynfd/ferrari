import { useReveal } from '../../hooks/useReveal'
import './SpecBand.css'

/**
 * Full-width spec highlight band — shows large numbers (power, acceleration, top speed).
 */
export default function SpecBand({ specs = [], label = '' }) {
  const ref = useReveal()
  return (
    <section className="spec-band" ref={ref} aria-label="Technical Specifications">
      {label && (
        <div className="container spec-band__header">
          <span className="section-label reveal">{label}</span>
        </div>
      )}
      <div className="spec-band__cells container">
        {specs.map((spec, i) => (
          <div key={i} className={`spec-cell reveal reveal-delay-${i + 1}`}>
            <span className="spec-cell__value">{spec.value}</span>
            <span className="spec-cell__unit section-label" style={{ color: 'var(--color-primary)' }}>
              {spec.unit}
            </span>
            <span className="spec-cell__label">{spec.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
