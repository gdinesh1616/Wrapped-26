import { useEffect } from 'react'
import Lenis from 'lenis'
import { ensureGsapScrollTrigger } from './gsapConfig'

let activeLenis = null

/**
 * Smoothly scrolls to a chapter element by ID using Lenis weighted inertia
 * when enabled, or instant/native fallback under reduced motion.
 */
export function scrollToSection(sectionId) {
  if (typeof document === 'undefined') return
  const target = document.getElementById(sectionId)
  if (!target) return

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      duration: 1.45,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    })
    return
  }

  const reduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  target.scrollIntoView({
    behavior: reduced ? 'auto' : 'smooth',
    block: 'start',
  })
}

/**
 * Initializes weighted inertial scrolling via Lenis synced with GSAP ScrollTrigger.
 * Automatically disables smooth scroll hijacking when prefers-reduced-motion is active.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const { gsap, ScrollTrigger } = ensureGsapScrollTrigger()
    const mediaQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null

    let lenis = null
    let tickerCallback = null

    const teardown = () => {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback)
        tickerCallback = null
      }
      if (lenis) {
        lenis.destroy()
        lenis = null
      }
      activeLenis = null
    }

    const setup = () => {
      teardown()
      if (mediaQuery?.matches) return

      lenis = new Lenis({
        lerp: 0.068,
        smoothWheel: true,
        wheelMultiplier: 0.85,
        syncTouch: false,
        anchors: true,
      })

      activeLenis = lenis
      lenis.on('scroll', ScrollTrigger.update)

      tickerCallback = (time) => {
        lenis?.raf(time * 1000)
      }

      gsap.ticker.add(tickerCallback)
      gsap.ticker.lagSmoothing(0)
    }

    setup()

    const handleMotionChange = () => setup()
    mediaQuery?.addEventListener?.('change', handleMotionChange)

    return () => {
      mediaQuery?.removeEventListener?.('change', handleMotionChange)
      teardown()
    }
  }, [])
}
