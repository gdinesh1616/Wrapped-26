import { useEffect, useRef } from 'react'
import {
  FlowerAnimation,
  OrcaAnimation,
  PetalLayer,
  SectionReveal,
  SparkleLayer,
} from '../components'
import { ensureGsapScrollTrigger } from '../utils/gsapConfig'

export function Finale() {
  const footerRef = useRef(null)
  const sunGlowRef = useRef(null)
  const orcaHorizonRef = useRef(null)

  useEffect(() => {
    const { gsap } = ensureGsapScrollTrigger()
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (footerRef.current && sunGlowRef.current) {
        gsap.fromTo(
          sunGlowRef.current,
          { scale: 0.8, opacity: 0.3 },
          {
            scale: 1.15,
            opacity: 0.68,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 85%',
              end: 'bottom bottom',
              scrub: 0.8,
            },
          }
        )
      }

      if (footerRef.current && orcaHorizonRef.current) {
        gsap.fromTo(
          orcaHorizonRef.current,
          { x: -26, opacity: 0.82 },
          {
            x: 24,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 75%',
              end: 'bottom bottom',
              scrub: 0.9,
            },
          }
        )
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <footer
      ref={footerRef}
      id="finale"
      aria-labelledby="finale-heading"
      className="relative overflow-hidden px-5 pt-24 pb-20 text-center text-cream sm:px-8 sm:pt-28 sm:pb-24"
      style={{
        background:
          'linear-gradient(180deg, var(--color-soft-pink) 0%, var(--color-sakura-pink) 22%, var(--color-lavender) 46%, var(--color-ocean-blue) 76%, var(--color-deep-navy) 100%)',
      }}
    >
      <PetalLayer density="light" tone="sakura" />
      <SparkleLayer count={6} color="cream" />

      {/* Warm sunset glow near horizon animated softly on scroll */}
      <div
        ref={sunGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-2xl"
        style={{ background: 'var(--color-cream)' }}
      />

      <div className="relative z-10 mx-auto max-w-xl">
        <SectionReveal variant="softScale">
          <p className="font-hand text-2xl text-deep-navy">Chapter 10 · To be continued</p>

          <h2 id="finale-heading" className="sr-only">
            To be continued — 10 December 2026
          </h2>

          <div className="mt-6 space-y-5 rounded-[var(--radius-card)] border border-white/25 bg-deep-navy/75 p-7 text-cream shadow-[var(--shadow-polaroid)] backdrop-blur-sm sm:p-10">
            <p className="font-serif text-2xl leading-snug text-white sm:text-3xl">
              One year of messages.
              <br />
              Countless little moments.
              <br />
              Two people who haven&apos;t met yet.
            </p>

            <p className="text-base leading-relaxed text-cream/90">
              And now, finally, one day closer to being in the same place.
            </p>

            <p className="font-serif text-3xl font-semibold tracking-wide text-sakura-pink sm:text-4xl">
              10 December 2026
            </p>

            <p className="text-sm leading-relaxed text-[color:var(--color-ink-on-dark-muted)] sm:text-base">
              This isn&apos;t the end of our story. It&apos;s just the beginning of a new chapter.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <FlowerAnimation size={42} kind="botanical" variant="sakura" />
              <div ref={orcaHorizonRef} className="inline-block">
                <OrcaAnimation size={175} tone="dark" />
              </div>
              <FlowerAnimation size={42} kind="botanical" variant="lavender" delay={0.12} />
            </div>
          </div>
        </SectionReveal>
      </div>
    </footer>
  )
}
