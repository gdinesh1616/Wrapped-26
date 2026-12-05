import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, KeyRound, Lock, Sparkles, Unlock } from 'lucide-react'
import { SECRET_GATE_CONFIG } from '../data/gate'
import { FlowerAnimation } from './FlowerAnimation.jsx'
import { OrcaAnimation } from './OrcaAnimation.jsx'
import { PetalLayer } from './PetalLayer.jsx'
import { SparkleLayer } from './SparkleLayer.jsx'

/**
 * Highly animated, blue frosted-glass floral gate displayed after
 * clicking "Open our story ♡". Unlocks the remaining chapters when the
 * secret nickname ("pandu") is entered.
 */
export function SecretGate({ onUnlock, onBack }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [shakeCount, setShakeCount] = useState(0)
  const [unlocked, setUnlocked] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (unlocked) return

    const normalized = code.trim().toLowerCase()
    if (normalized === SECRET_GATE_CONFIG.passcode.toLowerCase()) {
      setError('')
      setUnlocked(true)
      const delayMs = prefersReducedMotion ? 200 : 900
      window.setTimeout(() => {
        onUnlock?.()
      }, delayMs)
      return
    }

    setError(SECRET_GATE_CONFIG.wrongCodeMessage)
    setShakeCount((prev) => prev + 1)
  }

  return (
    <motion.section
      aria-labelledby="secret-gate-heading"
      initial={prefersReducedMotion ? undefined : { opacity: 0 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-14 text-cream sm:px-8"
      style={{
        background:
          'radial-gradient(circle at 22% 18%, var(--color-ocean-glow) 0%, transparent 45%), radial-gradient(circle at 82% 78%, color-mix(in srgb, var(--color-ocean-blue) 78%, var(--color-lavender)) 0%, transparent 50%), linear-gradient(168deg, var(--color-deep-navy) 0%, var(--color-ocean-blue) 55%, var(--color-deep-navy) 100%)',
      }}
    >
      {/* Drifting luminous blue & lavender aura orbs */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [-18, 22, -18], y: [-12, 16, -12], scale: [1, 1.08, 1] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 11, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute -top-16 -left-16 h-72 w-72 rounded-full opacity-45 blur-3xl sm:h-96 sm:w-96"
        style={{ background: 'var(--color-ocean-glow)' }}
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [16, -20, 16], y: [14, -14, 14], scale: [1.05, 0.96, 1.05] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 13, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute -right-16 -bottom-20 h-72 w-72 rounded-full opacity-40 blur-3xl sm:h-96 sm:w-96"
        style={{ background: 'var(--color-lavender)' }}
      />

      {/* Ambient sky-blue & lavender drifting petals + sparkles */}
      <PetalLayer density="medium" tone="blue" />
      <PetalLayer density="light" tone="lavender" className="opacity-70" />
      <SparkleLayer count={8} color="cream" />

      {/* Swimming orca gliding behind the frosted glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center opacity-35 sm:bottom-12"
      >
        <OrcaAnimation size={210} tone="dark" />
      </div>

      {/* Main Frosted Glass Card Wrapper with Corner Flower Garlands */}
      <div className="relative z-10 w-full max-w-md">
        {/* Top-left blooming floral cluster */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-7 -left-5 z-20 flex items-center gap-1 ${
            prefersReducedMotion ? '' : 'animate-gentle-float'
          }`}
        >
          <FlowerAnimation size={62} kind="botanical" variant="lavender" bloomOnMount delay={0.1} />
          <FlowerAnimation size={38} kind="sakura" variant="cream" bloomOnMount delay={0.22} />
        </div>

        {/* Top-right blooming floral cluster */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-6 -right-4 z-20 flex items-center gap-1 ${
            prefersReducedMotion ? '' : 'animate-gentle-float'
          }`}
        >
          <FlowerAnimation size={36} kind="sakura" variant="lavender" bloomOnMount delay={0.18} />
          <FlowerAnimation size={58} kind="botanical" variant="cream" bloomOnMount delay={0.3} />
        </div>

        {/* Bottom-left & bottom-right subtle blooms */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 -left-4 z-20 hidden sm:block"
        >
          <FlowerAnimation size={52} kind="sakura" variant="lavender" bloomOnMount delay={0.28} />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-6 z-20 hidden sm:block"
        >
          <FlowerAnimation size={56} kind="botanical" variant="sakura" bloomOnMount delay={0.34} />
        </div>

        {/* Frosted Blue Glass Panel */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 26, scale: 0.96 }}
          animate={
            prefersReducedMotion
              ? undefined
              : shakeCount > 0 && !unlocked
                ? {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    x: [0, -10, 10, -7, 7, -3, 3, 0],
                  }
                : { opacity: 1, y: 0, scale: unlocked ? 1.02 : 1, x: 0 }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-[color:var(--color-glass-border)] p-6 shadow-[0_24px_64px_-16px_var(--color-deep-navy)] backdrop-blur-xl sm:p-9"
          style={{
            backgroundColor: 'var(--color-glass-blue)',
            boxShadow:
              'inset 0 1px 1px color-mix(in srgb, var(--color-white) 32%, transparent), 0 24px 60px -14px var(--color-deep-navy)',
          }}
        >
          {/* Animated diagonal glass reflection sheen */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ x: ['-120%', '220%'] }}
              transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 opacity-20"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, var(--color-white) 50%, transparent 100%)',
              }}
            />
          )}

          <div className="relative z-10 text-center">
            {/* Animated Floral Lock Crest */}
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[color:var(--color-glass-border)] bg-deep-navy/50 shadow-inner backdrop-blur-md">
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : unlocked
                      ? { rotate: [0, -12, 12, 0], scale: [1, 1.2, 1] }
                      : { scale: [1, 1.06, 1] }
                }
                transition={
                  unlocked
                    ? { duration: 0.6 }
                    : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                {unlocked ? (
                  <Unlock className="h-7 w-7 text-sakura-pink" aria-hidden="true" />
                ) : (
                  <Lock className="h-6 w-6 text-lavender" aria-hidden="true" />
                )}
              </motion.div>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-lavender uppercase">
              <Sparkles className="h-3 w-3 text-sakura-pink" aria-hidden="true" />
              <span>{SECRET_GATE_CONFIG.badge}</span>
            </div>

            <h2
              id="secret-gate-heading"
              className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl"
            >
              {SECRET_GATE_CONFIG.heading}
            </h2>

            <p className="mt-2.5 text-base leading-relaxed text-cream">
              {SECRET_GATE_CONFIG.prompt}
            </p>
            <p className="mt-1 font-hand text-xl text-sakura-pink">
              {SECRET_GATE_CONFIG.subtext}
            </p>

            <AnimatePresence mode="wait">
              {unlocked ? (
                <motion.div
                  key="unlocked-bloom"
                  initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.9 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                  className="mt-7 flex flex-col items-center gap-3 rounded-2xl border border-white/25 bg-white/12 px-5 py-6 backdrop-blur-md"
                >
                  <div className="flex items-center justify-center gap-2">
                    <FlowerAnimation size={44} kind="sakura" variant="lavender" bloomOnMount />
                    <FlowerAnimation size={58} kind="botanical" variant="cream" bloomOnMount delay={0.08} />
                    <FlowerAnimation size={44} kind="sakura" variant="sakura" bloomOnMount delay={0.14} />
                  </div>
                  <p className="font-serif text-2xl font-semibold text-white">
                    {SECRET_GATE_CONFIG.unlockedMessage}
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="code-form"
                  onSubmit={handleSubmit}
                  className="mt-7 space-y-4 text-left"
                >
                  <div>
                    <label
                      htmlFor="secret-nickname-input"
                      className="block text-xs font-semibold tracking-wider text-lavender uppercase"
                    >
                      {SECRET_GATE_CONFIG.inputLabel}
                    </label>
                    <div className="relative mt-2">
                      <KeyRound
                        className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-lavender"
                        aria-hidden="true"
                      />
                      <input
                        id="secret-nickname-input"
                        type="text"
                        autoComplete="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={code}
                        onChange={(e) => {
                          setCode(e.target.value)
                          if (error) setError('')
                        }}
                        placeholder={SECRET_GATE_CONFIG.inputPlaceholder}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? 'gate-error' : undefined}
                        className="min-h-[50px] w-full rounded-2xl border border-white/30 bg-deep-navy/45 pr-4 pl-11 text-base text-white placeholder:text-lavender/65 backdrop-blur-md transition-colors focus:border-lavender focus:bg-deep-navy/65 focus:outline-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <motion.p
                      id="gate-error"
                      role="alert"
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                      className="rounded-xl border border-sakura-pink/40 bg-deep-navy/55 px-3.5 py-2.5 text-center text-sm text-sakura-pink"
                    >
                      {error}
                    </motion.p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.01 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/35 px-6 py-3 text-base font-semibold text-deep-navy shadow-[0_12px_30px_-8px_var(--color-deep-navy)] transition-opacity hover:opacity-95"
                    style={{
                      background:
                        'linear-gradient(120deg, var(--color-cream) 0%, var(--color-lavender) 52%, var(--color-sakura-pink) 100%)',
                    }}
                  >
                    <span>{SECRET_GATE_CONFIG.buttonLabel}</span>
                  </motion.button>

                  {onBack && (
                    <div className="flex justify-center pt-1 text-xs">
                      <button
                        type="button"
                        onClick={onBack}
                        className="inline-flex cursor-pointer items-center gap-1 text-cream/80 hover:text-white"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{SECRET_GATE_CONFIG.backLabel}</span>
                      </button>
                    </div>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
