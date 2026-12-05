import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CalendarHeart, Flame, MessageSquareHeart, Sparkles } from 'lucide-react'
import {
  AnimatedCounter,
  PetalLayer,
  RevealCard,
  SectionReveal,
} from '../components'
import {
  ACTIVITY_HIGHLIGHTS,
  MONTHLY_ACTIVITY,
  REPORT_SUMMARY,
  SENDER_BALANCE,
} from '../data/statistics'

const HIGHLIGHT_ICONS = {
  'most-talked-month': CalendarHeart,
  'most-talked-day': MessageSquareHeart,
  'favourite-weekday': Sparkles,
  'longest-run': Flame,
}

const ALL_CARD_IDS = [
  'hero',
  'balance',
  ...ACTIVITY_HIGHLIGHTS.map((item) => item.id),
]

export function Statistics() {
  const [revealedCards, setRevealedCards] = useState({})
  const prefersReducedMotion = useReducedMotion()

  const maxMonthlyCount = MONTHLY_ACTIVITY.length
    ? Math.max(...MONTHLY_ACTIVITY.map((m) => m.count), 1)
    : 1

  const activeDayRateNumeric = parseFloat(REPORT_SUMMARY.activeDayRate)

  const revealCard = (id) => {
    setRevealedCards((prev) => ({ ...prev, [id]: true }))
  }

  const allRevealed = ALL_CARD_IDS.every((id) => revealedCards[id])

  const revealAll = () => {
    const next = {}
    ALL_CARD_IDS.forEach((id) => {
      next[id] = true
    })
    setRevealedCards(next)
  }

  return (
    <section
      id="statistics"
      aria-labelledby="statistics-heading"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
      style={{
        background:
          'linear-gradient(180deg, var(--color-soft-pink) 0%, var(--color-lavender-tint) 55%, var(--color-cream) 100%)',
      }}
    >
      <div className="mx-auto max-w-4xl space-y-10">
        <SectionReveal className="text-center">
          <p className="font-hand text-2xl text-ocean-blue">Chapter 03</p>
          <h2
            id="statistics-heading"
            className="mt-1 font-serif text-4xl font-semibold text-deep-navy sm:text-5xl"
          >
            Our year in numbers
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--color-ink-secondary)] sm:text-base">
            Every number below is tucked inside a card — tap each one to reveal our year together.
          </p>

          {!allRevealed && (
            <button
              type="button"
              onClick={revealAll}
              className="mt-4 inline-flex cursor-pointer items-center rounded-full border border-[color:var(--color-border-paper)] bg-white/80 px-4 py-1.5 text-xs font-semibold text-ocean-blue shadow-xs transition-colors hover:bg-white"
            >
              Reveal all cards
            </button>
          )}
        </SectionReveal>

        {/* Hero Wrapped Card (Closed until tapped) */}
        <SectionReveal variant="softScale">
          <RevealCard
            isRevealed={Boolean(revealedCards.hero)}
            onReveal={() => revealCard('hero')}
            prompt="How many messages did we share?"
            hint="Tap to reveal our total ♡"
            tone="dark"
          >
            <div className="relative overflow-hidden p-6 text-center sm:p-10">
              <PetalLayer density="minimal" tone="sakura" className="opacity-55" />

              <div className="relative z-10">
                <p className="text-xs font-semibold tracking-[0.2em] text-sakura-pink uppercase">
                  Messages shared together
                </p>
                <p className="mt-3 font-serif text-6xl font-semibold tracking-tight text-white sm:text-7xl">
                  <AnimatedCounter
                    value={REPORT_SUMMARY.heroMessagesCount}
                    suffix={REPORT_SUMMARY.heroMessagesSuffix}
                    duration={1.45}
                    triggerOnMount
                  />
                </p>

                {/* Core cadence triplet */}
                <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[color:var(--color-border-dark)] pt-6 sm:grid-cols-3">
                  <div className="rounded-xl bg-white/8 px-4 py-3.5">
                    <p className="font-serif text-3xl font-semibold text-sakura-pink">
                      <AnimatedCounter
                        value={REPORT_SUMMARY.activeDays}
                        duration={1.25}
                        triggerOnMount
                      />
                    </p>
                    <p className="mt-1 text-xs text-cream/90">Active days</p>
                  </div>
                  <div className="rounded-xl bg-white/8 px-4 py-3.5">
                    <p className="font-serif text-3xl font-semibold text-lavender">
                      <AnimatedCounter
                        value={activeDayRateNumeric}
                        decimals={1}
                        suffix="%"
                        duration={1.25}
                        triggerOnMount
                      />
                    </p>
                    <p className="mt-1 text-xs text-cream/90">Active-day rate</p>
                  </div>
                  <div className="rounded-xl bg-white/8 px-4 py-3.5">
                    <p className="font-serif text-3xl font-semibold text-white">
                      <AnimatedCounter
                        value={REPORT_SUMMARY.avgMessagesPerActiveDay}
                        duration={1.15}
                        triggerOnMount
                      />
                    </p>
                    <p className="mt-1 text-xs text-cream/90">
                      Average messages per active day
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealCard>
        </SectionReveal>

        {/* Two-sided message balance comparison (Closed until tapped) */}
        <SectionReveal>
          <RevealCard
            isRevealed={Boolean(revealedCards.balance)}
            onReveal={() => revealCard('balance')}
            prompt="Who sent a little more between us?"
            hint="Tap to reveal the split ♡"
            tone="paper"
          >
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl font-semibold text-deep-navy sm:text-3xl">
                  Two voices, close to even
                </h3>
                <span className="font-hand text-xl text-ocean-blue">
                  {SENDER_BALANCE.caption}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                {SENDER_BALANCE.participants.map((person) => (
                  <div
                    key={person.name}
                    className="rounded-xl border border-[color:var(--color-border-paper)] bg-white/85 p-4"
                  >
                    <p className="text-xs font-semibold tracking-wider text-[color:var(--color-ink-muted)] uppercase">
                      {person.name}
                    </p>
                    <p className="mt-1 font-serif text-3xl font-semibold text-deep-navy">
                      <AnimatedCounter
                        value={person.count}
                        duration={1.35}
                        triggerOnMount
                      />
                    </p>
                    <p className="tabular-nums mt-0.5 text-sm font-medium text-ocean-blue">
                      {person.percentage}% of messages
                    </p>
                  </div>
                ))}
              </div>

              {/* Animated split progress bar */}
              <div
                className="mt-4 flex h-4 w-full overflow-hidden rounded-full border border-[color:var(--color-border-paper)] bg-cream"
                role="img"
                aria-label={`Message split: Praneeth ${SENDER_BALANCE.participants[0].percentage} percent, Dinesh ${SENDER_BALANCE.participants[1].percentage} percent`}
              >
                <motion.div
                  className="h-full bg-sakura-pink"
                  initial={
                    prefersReducedMotion
                      ? { width: `${SENDER_BALANCE.participants[0].percentage}%` }
                      : { width: '0%' }
                  }
                  animate={{
                    width: `${SENDER_BALANCE.participants[0].percentage}%`,
                  }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.div
                  className="h-full bg-ocean-blue"
                  initial={
                    prefersReducedMotion
                      ? { width: `${SENDER_BALANCE.participants[1].percentage}%` }
                      : { width: '0%' }
                  }
                  animate={{
                    width: `${SENDER_BALANCE.participants[1].percentage}%`,
                  }}
                  transition={{ duration: 1.05, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </RevealCard>
        </SectionReveal>

        {/* Highlight cards (Each closed until tapped) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ACTIVITY_HIGHLIGHTS.map((item, idx) => {
            const HighlightIcon = HIGHLIGHT_ICONS[item.id] || Sparkles
            const isFullWidth = idx === ACTIVITY_HIGHLIGHTS.length - 1

            return (
              <SectionReveal
                key={item.id}
                delay={idx * 0.05}
                className={isFullWidth ? 'sm:col-span-2' : ''}
              >
                <RevealCard
                  isRevealed={Boolean(revealedCards[item.id])}
                  onReveal={() => revealCard(item.id)}
                  prompt={item.prompt}
                  hint="Tap to reveal ♡"
                  tone="paper"
                >
                  <div className="flex h-full min-h-[172px] flex-col items-center justify-center gap-3 p-6 text-center sm:p-7">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--color-border-paper)] bg-white px-3 py-1 text-[11px] font-semibold tracking-wider text-ocean-blue uppercase shadow-xs">
                      <HighlightIcon className="h-3.5 w-3.5 text-sakura-accent" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>

                    <p className="font-serif text-3xl font-semibold text-deep-navy sm:text-4xl">
                      {item.numericValue ? (
                        <>
                          <AnimatedCounter
                            value={item.numericValue}
                            triggerOnMount
                          />
                          {item.valueSuffix}
                        </>
                      ) : (
                        item.value
                      )}
                    </p>

                    <div className="max-w-md">
                      {item.numericCount ? (
                        <span className="inline-flex items-center rounded-full bg-soft-pink px-4 py-1 text-sm font-semibold text-ocean-blue">
                          <AnimatedCounter
                            value={item.numericCount}
                            triggerOnMount
                          />
                          {item.detailSuffix}
                        </span>
                      ) : (
                        <p className="text-sm leading-relaxed text-[color:var(--color-ink-secondary)]">
                          {item.detail}
                        </p>
                      )}
                    </div>
                  </div>
                </RevealCard>
              </SectionReveal>
            )
          })}
        </div>

        {/* Optional monthly chart block (renders when monthly counts are configured) */}
        {MONTHLY_ACTIVITY.length > 0 && (
          <SectionReveal>
            <div className="rounded-[var(--radius-card)] border border-[color:var(--color-border-paper)] bg-white/85 p-6 shadow-[var(--shadow-paper)]">
              <h3 className="font-serif text-2xl font-semibold text-deep-navy">
                Monthly rhythm
              </h3>
              <div className="mt-5 grid grid-cols-6 items-end gap-2 sm:grid-cols-12">
                {MONTHLY_ACTIVITY.map((entry, idx) => {
                  const targetHeight = `${Math.max(
                    8,
                    Math.round((entry.count / maxMonthlyCount) * 100)
                  )}%`
                  return (
                    <div key={entry.month} className="flex flex-col items-center gap-1.5">
                      <div className="flex h-28 w-full items-end rounded-md bg-soft-pink/55 p-1">
                        <motion.div
                          className="w-full origin-bottom rounded-sm bg-ocean-blue"
                          style={{ height: targetHeight }}
                          initial={prefersReducedMotion ? undefined : { scaleY: 0 }}
                          whileInView={prefersReducedMotion ? undefined : { scaleY: 1 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.65,
                            delay: idx * 0.04,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </div>
                      <span className="text-[10px] text-[color:var(--color-ink-muted)]">
                        {entry.month}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </SectionReveal>
        )}


      </div>
    </section>
  )
}
