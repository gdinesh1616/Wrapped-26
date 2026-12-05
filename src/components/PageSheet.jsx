import { useEffect, useRef } from 'react'
import { ensureGsapScrollTrigger } from '../utils/gsapConfig'

/**
 * Wraps each story chapter like a weighted cotton paper sheet that gently
 * lifts and settles over the previous chapter with subtle scroll-drag inertia.
 */
export function PageSheet({ children, overlap = true, className = '' }) {
  const sheetRef = useRef(null)

  useEffect(() => {
    if (!overlap) return undefined

    const { gsap } = ensureGsapScrollTrigger()
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!sheetRef.current) return

      gsap.fromTo(
        sheetRef.current,
        { y: 42, scale: 0.98 },
        {
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sheetRef.current,
            start: 'top 98%',
            end: 'top 42%',
            scrub: 1.25,
          },
        }
      )
    })

    return () => mm.revert()
  }, [overlap])

  return (
    <div
      ref={sheetRef}
      className={`relative origin-top will-change-transform ${
        overlap
          ? '-mt-6 overflow-hidden rounded-t-[28px] shadow-[0_-18px_46px_-22px_color-mix(in_srgb,var(--color-deep-navy)_18%,transparent)] sm:rounded-t-[36px]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
