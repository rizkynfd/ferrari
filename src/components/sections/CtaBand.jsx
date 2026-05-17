import { Link } from 'react-router-dom'
import { useReveal } from '../../hooks/useReveal'
import './CtaBand.css'

/**
 * Pre-footer CTA band — dark canvas, large headline, single Rosso Corsa CTA.
 */
export default function CtaBand({ title = 'Build Your Ferrari.', cta = { label: 'Configure Now', href: '/range' } }) {
  const ref = useReveal()
  return (
    <section className="cta-band" ref={ref} aria-label="Call to action">
      <div className="container cta-band__inner">
        <h2 className="cta-band__title reveal">{title}</h2>
        <Link to={cta.href} className="btn btn--primary reveal reveal-delay-1">
          {cta.label}
        </Link>
      </div>
    </section>
  )
}
