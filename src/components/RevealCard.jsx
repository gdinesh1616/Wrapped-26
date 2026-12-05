import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { FlowerAnimation } from './FlowerAnimation.jsx'
import { ensureGsapScrollTrigger } from '../utils/gsapConfig'

/**
 * Interactive closed card that invites the visitor to tap to reveal
 * numbers and highlights in Chapter 3.
 */
export function RevealCard({
  isRevealed,
  onReveal,
  prompt,
  hint = 'Tap to reveal ♡',
  tone = 'light',
  className = '',
  children,
}) {
  const prefersReducedMotion = useReducedMotion()
  const isDark = tone === 'dark'

  const surfaceClasses = isDark
    ? 'border-[color:var(--color-border-paper)] bg-deep-navy text-cream shadow-[var(--shadow-polaroid)]'
    : tone === 'paper'
      ? 'paper-grain border-[color:var(--color-border-paper)] text-deep-navy shadow-[var(--shadow-paper)]'
      : 'border-[color:var(--color-border-paper)] bg-white text-deep-navy shadow-[var(--shadow-paper)]'

  return (
    <div
      className={`relative h-full overflow-hidden rounded-[var(--radius-card)] border ${surfaceClasses} ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!isRevealed ? (
          <motion.button
            key="closed"
            type="button"
            onClick={onReveal}
            aria-expanded="false"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.01 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96 }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="group flex h-full min-h-[172px] w-full cursor-pointer flex-col items-center justify-center gap-3 p-6 text-center sm:p-8"
          >
            <div className="flex items-center gap-2">
              <FlowerAnimation
                size={38}
                variant={isDark ? 'sakura' : 'lavender'}
                bloomOnMount
              />
            </div>

            <p
              className={`font-serif text-2xl font-semibold sm:text-3xl ${
                isDark ? 'text-white' : 'text-deep-navy'
              }`}
            >
              {prompt}
            </p>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-transform group-hover:-translate-y-0.5 ${
                isDark
                  ? 'border border-sakura-pink/45 bg-white/10 text-sakura-pink'
                  : 'border border-[color:var(--color-border-paper)] bg-soft-pink text-ocean-blue'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hint}</span>
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="open"
            initial={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => {
              ensureGsapScrollTrigger().ScrollTrigger.refresh()
            }}
            className="h-full"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
