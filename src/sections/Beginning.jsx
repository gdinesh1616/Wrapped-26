import { useEffect, useRef } from 'react'
import { Calendar, Sparkles } from 'lucide-react'
import { FlowerAnimation, SectionReveal } from '../components'
import { TIMELINE_ENTRIES } from '../data/timeline'
import { ensureGsapScrollTrigger } from '../utils/gsapConfig'

export function Beginning() {
  const timelineRef = useRef(null)
  const spineRef = useRef(null)

  useEffect(() => {
    const { gsap } = ensureGsapScrollTrigger()
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!timelineRef.current || !spineRef.current) return
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.6,
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="beginning"
      aria-labelledby="beginning-heading"
      className="relative bg-cream px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <SectionReveal className="text-center">
          <p className="font-hand text-2xl text-ocean-blue">Chapter 02</p>
          <h2
            id="beginning-heading"
            className="mt-1 font-serif text-4xl font-semibold text-deep-navy sm:text-5xl"
          >
            How our story began
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[color:var(--color-ink-secondary)]">
            From our very first chat online to the day we finally meet.
          </p>
        </SectionReveal>

        <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Vertical scrapbook spine animated on scroll */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3.5 w-0.5 rounded-full bg-sakura-pink sm:left-5"
          />

          <ol className="space-y-8">
            {TIMELINE_ENTRIES.map((entry, index) => (
              <li key={entry.id} className="relative">
                {/* Flower marker */}
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-8 flex h-7 w-7 items-center justify-center rounded-full border border-[color:var(--color-border-paper)] bg-cream shadow-xs sm:-left-10 sm:h-8 sm:w-8"
                >
                  <FlowerAnimation
                    size={22}
                    variant={entry.isHighlight ? 'lavender' : 'sakura'}
                    delay={index * 0.05}
                  />
                </span>

                <SectionReveal variant="paper" delay={index * 0.05}>
                  <article
                    className={`rounded-[var(--radius-card)] p-5 shadow-[var(--shadow-paper)] sm:p-6 ${
                      entry.isHighlight
                        ? 'border border-sakura-pink bg-soft-pink/85'
                        : entry.isPlaceholder
                          ? 'border border-dashed border-[color:var(--color-border-paper)] bg-white/80'
                          : 'paper-grain border border-[color:var(--color-border-paper)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-wide text-ocean-blue">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{entry.date}</span>
                      </span>

                      {entry.isPlaceholder && (
                        <span className="rounded-full bg-lavender/65 px-2.5 py-0.5 text-[11px] font-medium text-deep-navy">
                          Milestone slot
                        </span>
                      )}

                      {entry.isHighlight && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-deep-navy px-2.5 py-0.5 text-[11px] font-medium text-cream">
                          <Sparkles className="h-3 w-3 text-sakura-pink" aria-hidden="true" />
                          <span>The big day</span>
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-semibold text-deep-navy">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--color-ink-secondary)] sm:text-base">
                      {entry.description}
                    </p>
                    {entry.caveat && (
                      <p className="mt-3 border-t border-[color:var(--color-border-paper)] pt-2.5 text-xs leading-relaxed text-[color:var(--color-ink-muted)]">
                        Note: {entry.caveat}
                      </p>
                    )}
                  </article>
                </SectionReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
