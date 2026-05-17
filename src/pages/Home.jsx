import { useEffect } from 'react'
import HeroSlider from '../components/hero/HeroSlider'
import EditorialGrid from '../components/sections/EditorialGrid'
import CtaBand from '../components/sections/CtaBand'
import '../styles/index.css'
import '../components/ui/Button.css'

export default function Home() {
  useEffect(() => {
    document.title = 'Ferrari — Sports Cars'
  }, [])

  return (
    <>
      {/* Full-bleed cinematic hero */}
      <HeroSlider />

      {/* Sports cars editorial grid */}
      <EditorialGrid />

      {/* Pre-footer CTA */}
      <CtaBand
        title="Find Your Ferrari."
        cta={{ label: 'Explore All Models', href: '/range' }}
      />
    </>
  )
}
