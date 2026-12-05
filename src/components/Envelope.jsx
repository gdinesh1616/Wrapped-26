import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Heart, MailOpen } from 'lucide-react'
import { PetalLayer } from './PetalLayer.jsx'
import { ensureGsapScrollTrigger } from '../utils/gsapConfig'

/**
 * Interactive stationery envelope with triangular flap opening,
 * letter slide-out, and soft drifting petals when opened.
 */
export function Envelope({
  isOpen = false,
  onToggle,
  closedLabel = 'Tap to open letter',
  openLabel = 'Fold letter back',
  sealText = '',
  children,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className={`relative mx-auto w-full max-w-lg ${className}`}>
      {/* Gentle localized petal drift when the letter is open */}
      {isOpen && <PetalLayer density="minimal" tone="sakura" className="-inset-x-6 -inset-y-8" />}

      <div className="relative z-10 overflow-hidden rounded-[var(--radius-card)] border border-[color:var(--color-border-paper)] bg-soft-pink/80 p-4 shadow-[var(--shadow-polaroid)] sm:p-6">
        {/* Envelope Flap + Seal Interactive Control */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-[color:var(--color-border-paper)] bg-cream text-center shadow-xs transition-colors hover:bg-white"
        >
          {/* Envelope geometric top triangular flap */}
          <motion.div
            aria-hidden="true"
            style={{ transformOrigin: 'top center', transformPerspective: 800 }}
            animate={
              prefersReducedMotion
                ? undefined
                : { rotateX: isOpen ? 165 : 0, opacity: isOpen ? 0.55 : 1 }
            }
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none w-full"
          >
            <svg viewBox="0 0 400 84" preserveAspectRatio="none" className="block h-14 w-full sm:h-16">
              <path
                d="M0 0 L400 0 L200 78 Z"
                fill="var(--color-sakura-pink)"
                fillOpacity="0.48"
              />
              <path
                d="M0 0 L200 78 L400 0"
                fill="none"
                stroke="var(--color-border-paper)"
                strokeWidth="2"
              />
            </svg>
          </motion.div>

          <div className="relative -mt-4 flex flex-col items-center px-5 pb-6">
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: isOpen ? 0.94 : [1, 1.05, 1] }
              }
              transition={
                isOpen
                  ? { duration: 0.3 }
                  : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
              }
              className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--color-border-paper)] bg-white text-ocean-blue shadow-xs"
            >
              {isOpen ? (
                <MailOpen className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Heart className="h-5 w-5 fill-sakura-pink text-ocean-blue" aria-hidden="true" />
              )}
            </motion.div>

            {sealText && (
              <span className="font-hand text-xl text-ocean-blue">{sealText}</span>
            )}
            <span className="mt-1 text-sm font-medium text-deep-navy">
              {isOpen ? openLabel : closedLabel}
            </span>
          </div>
        </button>

        {/* Sliding letter sheet */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 26, height: 0 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, height: 'auto' }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, height: 0 }
              }
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() => {
                ensureGsapScrollTrigger().ScrollTrigger.refresh()
              }}
              className="overflow-hidden"
            >
              <div className="paper-grain mt-4 rounded-xl border border-[color:var(--color-border-paper)] p-5 shadow-xs sm:p-7">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
