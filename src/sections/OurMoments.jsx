import { motion, useReducedMotion } from 'framer-motion'
import { FlowerAnimation, SectionReveal } from '../components'
import { MOMENT_THEMES } from '../data/moments'

export function OurMoments() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="our-moments"
      aria-labelledby="our-moments-heading"
      className="relative px-5 py-20 sm:px-8 sm:py-24"
      style={{
        background:
          'linear-gradient(180deg, var(--color-cream) 0%, var(--color-soft-pink) 50%, var(--color-lavender-tint) 100%)',
      }}
    >
      <div className="mx-auto max-w-4xl">
        <SectionReveal className="text-center">
          <p className="font-hand text-2xl text-ocean-blue">Chapter 05</p>
          <h2
            id="our-moments-heading"
            className="mt-1 font-serif text-4xl font-semibold text-deep-navy sm:text-5xl"
          >
            Things that make us, us
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--color-ink-secondary)] sm:text-base">
            Seven recurring themes that appeared in our chats — keyword signals across the year, waiting for your chosen real excerpts.
          </p>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {MOMENT_THEMES.map((theme, idx) => {
            const isLast = idx === MOMENT_THEMES.length - 1
            const xOffset = isLast ? 0 : idx % 2 === 0 ? -14 : 14

            return (
              <motion.div
                key={theme.id}
                initial={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: 20, x: xOffset }
                }
                whileInView={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 1, y: 0, x: 0 }
                }
                viewport={{ once: true, amount: 0.22 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={isLast ? 'sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-xl' : ''}
              >
                <article className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-[color:var(--color-border-paper)] bg-white/92 p-6 shadow-[var(--shadow-paper)] transition-shadow hover:shadow-md">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="tabular-nums font-hand text-xl text-ocean-blue">
                          Theme {theme.number}
                        </span>
                        <h3 className="mt-0.5 font-serif text-2xl font-semibold text-deep-navy">
                          {theme.title}
                        </h3>
                      </div>
                      <FlowerAnimation
                        size={48}
                        kind={idx % 2 === 0 ? 'botanical' : 'sakura'}
                        variant={theme.flowerVariant}
                        delay={0.08}
                      />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-ink-secondary)]">
                      {theme.caption}
                    </p>
                  </div>

                  {theme.excerpt && (
                    <blockquote className="mt-5 rounded-xl border border-[color:var(--color-border-paper)] bg-cream/85 px-4 py-3 text-xs leading-relaxed text-[color:var(--color-ink-secondary)]">
                      {theme.excerpt}
                    </blockquote>
                  )}
                </article>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
