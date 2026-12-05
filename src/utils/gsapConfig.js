import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let isRegistered = false

/**
 * Registers GSAP ScrollTrigger once across the application.
 */
export function ensureGsapScrollTrigger() {
  if (!isRegistered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger)
    isRegistered = true
  }
  return { gsap, ScrollTrigger }
}

/**
 * Returns true when the visitor prefers reduced motion.
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
