import { useEffect, useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import CtaBand from '../components/sections/CtaBand'
import './Experiences.css'

const experiences = [
  {
    index: '01',
    title: 'Ferrari Driving Experience',
    label: 'Track Days',
    description:
      'Push the most iconic Ferraris to their limits on legendary circuits around the world, guided by expert instructors from the Ferrari Driver Academy.',
    stats: [
      { value: '40+', label: 'Circuits Worldwide' },
      { value: '15', label: 'Countries' },
    ],
    imgSrc: '/images/488 Pista/488 - 3.jpg',
    imgAlt: 'Ferrari 488 Pista on track',
    accent: '#da291c',
  },
  {
    index: '02',
    title: 'XX Programme',
    label: 'Extreme Performance',
    description:
      'The most exclusive track programme in the world, reserved for a select group of Ferrari owners seeking the ultimate adrenaline rush with prototype-derived technology.',
    stats: [
      { value: '5', label: 'Annual Events' },
      { value: '963', label: 'CV Combined' },
    ],
    imgSrc: '/images/Laferrari Aperta/Laferrari Aperta3.jpeg',
    imgAlt: 'LaFerrari Aperta at speed',
    accent: '#da291c',
  },
  {
    index: '03',
    title: 'Cavalcade',
    label: 'Grand Tour',
    description:
      'Experience some of the world\'s most breathtaking routes aboard a convoy of Ferraris, accompanied by the factory team through iconic landscapes.',
    stats: [
      { value: '30+', label: 'Years of Heritage' },
      { value: '500+', label: 'km Per Stage' },
    ],
    imgSrc: '/images/F40/F40 - Samping.jpeg',
    imgAlt: 'Ferrari F40 on an open road',
    accent: '#da291c',
  },
]

export default function Experiences() {
  const [activeExp, setActiveExp] = useState(0)
  const [heroMounted, setHeroMounted] = useState(false)
  const ref = useReveal()

  useEffect(() => {
    document.title = 'Experiences — Ferrari'
    // Small delay ensures browser starts loading background images before showing them
    const t = setTimeout(() => setHeroMounted(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="exp-page" ref={ref}>
      {/* ── Hero ────────────────────────────────────────── */}
      <header className="exp-page__hero">
        {/* Animated background images — using <img> for reliable loading */}
        {experiences.map((exp, i) => (
          <img
            key={exp.index}
            src={exp.imgSrc}
            alt=""
            className={`exp-page__hero-img ${heroMounted && i === activeExp ? 'exp-page__hero-img--active' : ''}`}
            aria-hidden
          />
        ))}
        <div className="exp-page__hero-overlay" />

        <div className="exp-page__hero-content container reveal">
          <span className="exp-page__hero-label">Ferrari Experiences</span>
          <h1 className="exp-page__hero-title">Life at the Limit.</h1>
          <p className="exp-page__hero-subtitle">
            Because some emotions can only be felt behind the wheel of a Ferrari.
          </p>
        </div>

        {/* Scroll cue */}
        <div className="exp-page__scroll-cue" aria-hidden>
          <span />
        </div>
      </header>

      {/* ── Experience Cards ────────────────────────────── */}
      <section className="exp-section">
        {experiences.map((exp, i) => (
          <article
            key={exp.index}
            className={`exp-card ${activeExp === i ? 'exp-card--active' : ''} reveal`}
            onMouseEnter={() => setActiveExp(i)}
          >
            {/* Image panel */}
            <div className="exp-card__media">
              <img
                src={exp.imgSrc}
                alt={exp.imgAlt}
                className="exp-card__img"
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
              <div className="exp-card__media-overlay" />
              <span className="exp-card__index">{exp.index}</span>
            </div>

            {/* Text panel */}
            <div className="exp-card__body">
              <div className="exp-card__body-inner">
                <span className="exp-card__label">{exp.label}</span>
                <h2 className="exp-card__title">{exp.title}</h2>
                <p className="exp-card__desc">{exp.description}</p>

                <div className="exp-card__stats">
                  {exp.stats.map((s) => (
                    <div key={s.label} className="exp-card__stat">
                      <span className="exp-card__stat-value">{s.value}</span>
                      <span className="exp-card__stat-label">{s.label}</span>
                    </div>
                  ))}
                </div>

                <a href="#" className="exp-card__cta">
                  Learn More
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>

      <CtaBand
        title="Request Your Experience."
        cta={{ label: 'Get in Touch', href: '#' }}
      />
    </div>
  )
}
