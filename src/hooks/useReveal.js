import { useEffect, useRef } from 'react'

/**
 * Progressive-enhancement reveal system.
 *
 * Strategy:
 *  - Content is VISIBLE by default (CSS `.reveal` has opacity: 1)
 *  - On first call, JS adds `js-reveal` to <body>, enabling animations
 *  - IntersectionObserver adds `.visible` to each element as it scrolls into view
 *  - Safety timer adds `.visible` to everything after 1s — no stuck invisible content
 */
let globalInit = false

export function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    // Activate animation mode on body (once, globally)
    if (!globalInit) {
      globalInit = true
      document.body.classList.add('js-reveal')
    }

    // Run after paint so we get accurate BoundingClientRects
    const frameId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const all = Array.from(document.querySelectorAll('.reveal:not(.visible)'))

        // Immediately reveal anything already in viewport
        all.forEach((el) => {
          const rect = el.getBoundingClientRect()
          if (rect.top < window.innerHeight + 100) {
            el.classList.add('visible')
          }
        })

        const hidden = Array.from(document.querySelectorAll('.reveal:not(.visible)'))
        if (!hidden.length) return

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('visible')
                observer.unobserve(entry.target)
              }
            })
          },
          { threshold: 0.04, rootMargin: '0px 0px 100px 0px' }
        )

        hidden.forEach((el) => observer.observe(el))

        // Safety: reveal all after 1s (handles edge cases)
        const safety = setTimeout(() => {
          document.querySelectorAll('.reveal:not(.visible)').forEach((el) =>
            el.classList.add('visible')
          )
          observer.disconnect()
        }, 1000)

        return () => {
          clearTimeout(safety)
          observer.disconnect()
        }
      })
    })

    return () => cancelAnimationFrame(frameId)
  }, [])

  return ref
}
