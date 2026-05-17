import { useState, useEffect, useRef } from 'react'
import DiscoverLink from '../ui/DiscoverLink'
import './HeroSlider.css'

// Media served from /public directory
const slides = [
  {
    id: 'slide-488',
    type: 'video',
    src: '/videos/488 Pista.mp4',
    label: 'Sports Cars',
    title: 'Ferrari 488 Pista',
    subtitle: 'The most powerful V8 in Ferrari history.',
    cta: { label: 'Discover', href: '/range/488-pista' },
  },
  {
    id: 'slide-f40',
    type: 'video',
    src: '/videos/F40.mp4',
    label: 'Ferrari Classiche',
    title: 'Ferrari F40',
    subtitle: 'The last Ferrari Enzo approved.',
    cta: { label: 'Discover', href: '/range/f40' },
  },
  {
    id: 'slide-la',
    type: 'image',
    src: '/images/Laferrari Aperta/Laferrari Aperta2.jpeg',
    label: 'Special Series',
    title: 'LaFerrari Aperta',
    subtitle: 'The pinnacle of open-top performance.',
    cta: { label: 'Discover', href: '/range/laferrari-aperta' },
  },
]

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const intervalRef = useRef(null)

  const goTo = (index) => {
    if (transitioning || index === current) return
    setTransitioning(true)
    setTimeout(() => {
      setCurrent(index)
      setTransitioning(false)
    }, 400)
  }

  const next = () => goTo((current + 1) % slides.length)

  const resetInterval = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(next, 7000)
  }

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 7000)
    return () => clearInterval(intervalRef.current)
  }, [current])

  const slide = slides[current]

  return (
    <section className="hero-slider" aria-label="Featured Models">
      {/* Media backgrounds */}
      <div className={`hero-slider__bg ${transitioning ? 'hero-slider__bg--out' : 'hero-slider__bg--in'}`}>
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`hero-slider__media-wrap ${i === current ? 'hero-slider__media-wrap--active' : ''}`}
            aria-hidden={i !== current}
          >
            {s.type === 'video' ? (
              <video
                className="hero-slider__video"
                src={s.src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                onError={(e) => {
                  // Gracefully show dark fallback if video not found
                  e.currentTarget.style.display = 'none'
                }}
              />
            ) : (
              <img
                src={s.src}
                alt=""
                className="hero-slider__image"
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
            )}
            {/* Fallback dark bg always rendered beneath media */}
            <div className="hero-slider__fallback-bg" />
          </div>
        ))}
        <div className="hero-slider__overlay" />
      </div>

      {/* Content */}
      <div className="hero-slider__content">
        <div className="hero-slider__text">
          <span key={`lbl-${current}`} className="hero-slider__label">{slide.label}</span>
          <h1 key={`ttl-${current}`} className="hero-slider__title">{slide.title}</h1>
          <p key={`sub-${current}`} className="hero-slider__subtitle">{slide.subtitle}</p>
          <div key={`cta-${current}`} className="hero-slider__ctas">
            <DiscoverLink to={slide.cta.href}>{slide.cta.label}</DiscoverLink>
          </div>
        </div>

        {/* Dots */}
        <div className="hero-slider__dots" role="tablist" aria-label="Slide navigation">
          {slides.map((s, i) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={i === current}
              aria-label={`Slide ${i + 1}: ${s.title}`}
              className={`hero-slider__dot ${i === current ? 'hero-slider__dot--active' : ''}`}
              onClick={() => { resetInterval(); goTo(i) }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
