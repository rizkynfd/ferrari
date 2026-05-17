import { useEffect } from 'react'
import { useReveal } from '../hooks/useReveal'
import CtaBand from '../components/sections/CtaBand'
import './Collections.css'

const collectionItems = [
  {
    title: 'Clothing & Accessories',
    description: 'Wear the legend. Official Ferrari apparel crafted for enthusiasts and collectors.',
    label: 'Collection',
    accent: '#da291c',
  },
  {
    title: 'Scale Models',
    description: 'Precision die-cast replicas — every detail faithfully reproduced.',
    label: 'Collection',
    accent: '#303030',
  },
  {
    title: 'Watches & Jewellery',
    description: 'Timepieces and fine jewellery inspired by the art of motorsport.',
    label: 'Collection',
    accent: '#1a1a1a',
  },
  {
    title: 'Homeware & Lifestyle',
    description: 'Bring the Ferrari spirit into every corner of your life.',
    label: 'Collection',
    accent: '#222',
  },
]

export default function Collections() {
  const ref = useReveal()

  useEffect(() => {
    document.title = 'Collections — Ferrari'
  }, [])

  return (
    <div className="collections-page" ref={ref}>
      {/* Header */}
      <header className="collections-page__hero container">
        <span className="section-label reveal">Ferrari Collections</span>
        <h1 className="collections-page__title reveal reveal-delay-1">
          The Ferrari Lifestyle
        </h1>
        <p className="collections-page__subtitle reveal reveal-delay-2">
          Beyond the road. The Ferrari Collections bring the passion of the Prancing Horse to every facet of life.
        </p>
      </header>
      <div className="collections-page__divider hairline" />

      {/* Grid */}
      <section className="collections-page__grid container">
        {collectionItems.map((item, i) => (
          <div
            key={item.title}
            className={`collection-item reveal reveal-delay-${Math.min(i + 1, 4)}`}
          >
            <div
              className="collection-item__media"
              style={{ background: `linear-gradient(135deg, ${item.accent} 0%, #0d0d0d 100%)` }}
            >
              {/* Pattern overlay */}
              <div className="collection-item__pattern" />
              {/* Category badge */}
              <span className="collection-item__badge section-label">{item.label}</span>
            </div>
            <div className="collection-item__body">
              <h2 className="collection-item__title">{item.title}</h2>
              <p className="collection-item__desc">{item.description}</p>
              <button className="btn btn--outline collection-item__cta">Explore</button>
            </div>
          </div>
        ))}
      </section>

      <CtaBand
        title="Discover the Full Collection."
        cta={{ label: 'Shop Now', href: '#' }}
      />
    </div>
  )
}
