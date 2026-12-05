import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import { FlowerAnimation, OrcaAnimation, PetalLayer, SparkleLayer } from '../components'
import { ensureGsapScrollTrigger } from '../utils/gsapConfig'
import { scrollToSection } from '../utils/smoothScroll'

export function Welcome({ onOpenStory }) {
  const sectionRef = useRef(null)
  const branchRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const { gsap } = ensureGsapScrollTrigger()
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!sectionRef.current || !branchRef.current) return
      gsap.to(branchRef.current, {
        y: 36,
        x: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.1,
        },
      })
    })

    return () => mm.revert()
  }, [])

  const handleOpenStory = () => {
    if (typeof onOpenStory === 'function') {
      onOpenStory()
      return
    }
    scrollToSection('beginning')
  }

  const revealStep = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section
      ref={sectionRef}
      id="welcome"
      aria-labelledby="welcome-heading"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-24 text-center text-cream sm:px-8"
      style={{
        background:
          'linear-gradient(175deg, var(--color-deep-navy) 0%, var(--color-ocean-blue) 46%, color-mix(in srgb, var(--color-lavender) 70%, var(--color-ocean-blue)) 82%, var(--color-soft-pink) 100%)',
      }}
    >
      {/* Sakura branch silhouette with subtle scroll parallax */}
      <svg
        ref={branchRef}
        aria-hidden="true"
        viewBox="0 0 360 220"
        className="pointer-events-none absolute top-0 left-0 h-44 w-64 opacity-30 sm:h-56 sm:w-80"
      >
        <path
          d="M-10 18 C65 36, 130 62, 225 46 M95 45 C128 84, 165 104, 212 108 M160 52 C192 34, 232 22, 275 28"
          fill="none"
          stroke="var(--color-sakura-pink)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="118" cy="48" r="7" fill="var(--color-sakura-pink)" />
        <circle cx="154" cy="49" r="9" fill="var(--color-sakura-pink)" />
        <circle cx="212" cy="108" r="6" fill="var(--color-soft-pink)" />
        <circle cx="232" cy="44" r="7" fill="var(--color-sakura-pink)" />
        <circle cx="272" cy="28" r="6" fill="var(--color-lavender)" />
      </svg>

      <PetalLayer density="medium" tone="sakura" />
      <SparkleLayer count={7} color="cream" />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        <motion.div
          {...revealStep(0.08)}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-deep-navy/45 px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-sakura-pink uppercase backdrop-blur-xs"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>2025-26</span>
        </motion.div>

        <motion.h1
          id="welcome-heading"
          {...revealStep(0.24)}
          className="font-serif text-4xl font-semibold tracking-wide text-white uppercase drop-shadow-xs sm:text-6xl"
        >
          Our Year,
          <span className="mt-1 block text-sakura-pink">Our Little Universe</span>
        </motion.h1>

        <motion.p
          {...revealStep(0.44)}
          className="mt-5 max-w-md text-base leading-relaxed text-cream/95 sm:text-lg"
        >
          Somewhere between two screens, we found each other.
        </motion.p>

        {/* Swimming orca & floral motif */}
        <motion.div
          {...revealStep(0.62)}
          className="my-8 flex items-center justify-center gap-4"
        >
          <FlowerAnimation size={42} variant="sakura" bloomOnMount delay={0.65} />
          <OrcaAnimation size={168} tone="dark" />
          <FlowerAnimation size={42} variant="lavender" bloomOnMount delay={0.75} />
        </motion.div>

        <motion.button
          type="button"
          onClick={handleOpenStory}
          {...revealStep(0.8)}
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full border border-sakura-pink/70 bg-cream px-7 py-3 text-base font-semibold text-deep-navy shadow-[var(--shadow-glow-sakura)] transition-colors hover:bg-white"
        >
          <span>Open our story ♡</span>
          <ArrowDown className="h-4 w-4 text-ocean-blue" aria-hidden="true" />
        </motion.button>
      </div>
    </section>
  )
}
