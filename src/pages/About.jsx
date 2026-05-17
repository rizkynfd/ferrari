import { useEffect } from 'react'
import { useReveal } from '../hooks/useReveal'
import CtaBand from '../components/sections/CtaBand'
import './About.css'

const milestones = [
  { year: '1947', event: 'Enzo Ferrari founds Scuderia Ferrari S.p.A. in Maranello, Italy.' },
  { year: '1949', event: 'The Ferrari 166 MM wins the Mille Miglia and 24 Hours of Le Mans.' },
  { year: '1962', event: 'The Ferrari 250 GTO — considered the greatest Ferrari ever built — is born.' },
  { year: '1984', event: 'Enzo Ferrari receives the honorary degree of Mechanical Engineering.' },
  { year: '1987', event: 'The F40 is unveiled — the last car personally approved by Enzo Ferrari.' },
  { year: '2013', event: 'The LaFerrari — the first hybrid Ferrari — debuts at Geneva Motor Show.' },
  { year: '2022', event: 'Ferrari celebrates its 75th anniversary with the Icona SP3 Daytona.' },
]

const values = [
  { label: 'Heritage', value: '75+', unit: 'Years' },
  { label: 'Championships', value: '16', unit: 'F1 Titles' },
  { label: 'Employees', value: '4,500+', unit: 'People' },
  { label: 'Cars Built', value: '14,000+', unit: 'Per Year' },
]

export default function About() {
  const ref = useReveal()

  useEffect(() => {
    document.title = 'About — Ferrari'
  }, [])

  return (
    <div className="about-page" ref={ref}>
      {/* Hero */}
      <header className="about-page__hero">
        <img
          src="/images/F40/F40 - Samping.jpeg"
          alt="Ferrari F40 side profile"
          className="about-page__hero-img"
        />
        <div className="about-page__hero-overlay" aria-hidden="true" />
        <div className="container about-page__hero-content">
          <span className="section-label reveal">About Ferrari</span>
          <h1 className="about-page__title reveal reveal-delay-1">
            We Are the<br />Prancing Horse.
          </h1>
          <p className="about-page__subtitle reveal reveal-delay-2">
            Founded in 1947 by Enzo Ferrari, the Prancing Horse has become the world's most
            recognised symbol of performance, luxury, and passion.
          </p>
        </div>
      </header>

      {/* Stats band */}
      <section className="about-page__stats">
        <div className="container about-page__stats-grid">
          {values.map((v, i) => (
            <div key={v.label} className={`about-stat reveal reveal-delay-${i + 1}`}>
              <span className="about-stat__value">{v.value}</span>
              <span className="about-stat__unit section-label" style={{ color: 'var(--color-primary)' }}>{v.unit}</span>
              <span className="about-stat__label">{v.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Heritage section */}
      <section className="about-page__heritage container" id="heritage">
        <div className="about-page__heritage-intro reveal">
          <span className="section-label">Heritage</span>
          <h2 className="about-page__heading reveal reveal-delay-1">Born from Racing.</h2>
          <p className="about-page__body reveal reveal-delay-2">
            Every Ferrari road car carries the DNA of the racing circuit. From the 125 S to the
            LaFerrari Aperta, each model is a direct expression of our relentless pursuit of
            performance. Maranello is not just a place — it is a state of mind.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="about-page__timeline container" aria-label="Ferrari History Timeline">
        <span className="section-label reveal">Timeline</span>
        <h2 className="about-page__heading reveal reveal-delay-1" style={{ marginBottom: 'var(--space-xl)' }}>
          Defining Moments.
        </h2>
        <div className="timeline">
          {milestones.map((m, i) => (
            <div key={m.year} className={`timeline__item reveal reveal-delay-${Math.min(i % 4 + 1, 4)}`}>
              <span className="timeline__year">{m.year}</span>
              <div className="timeline__line" aria-hidden="true" />
              <p className="timeline__event">{m.event}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Become Part of the Legend."
        cta={{ label: 'Find a Dealer', href: '#' }}
      />
    </div>
  )
}
