import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Lock } from 'lucide-react'

function resolveAssetUrl(src) {
  if (!src) return null
  if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) {
    return src
  }
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const normalizedSrc = src.startsWith('/') ? src.slice(1) : src
  return `${normalizedBase}${normalizedSrc}`
}

/**
 * Interactive scrapbook Polaroid frame supporting:
 * 1) Real images (`src`) with tap-to-straighten inspection,
 * 2) Locked mystery frame (`locked` -> `?` placeholder with gentle lock-nudge on tap),
 * 3) Clean blank Polaroid canvas (`!src && !locked`) ready for user images.
 */
export function Polaroid({
  src,
  alt = '',
  caption,
  dateLabel,
  subtext,
  rotation = 0,
  locked = false,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion()
  const [focused, setFocused] = useState(false)
  const [lockedBump, setLockedBump] = useState(0)
  const resolvedSrc = resolveAssetUrl(src)

  const handleTap = () => {
    if (locked) {
      setLockedBump((prev) => prev + 1)
      return
    }
    setFocused((prev) => !prev)
  }

  return (
    <motion.figure
      className={`group relative mx-auto w-full max-w-[300px] ${className}`}
      initial={
        prefersReducedMotion
          ? undefined
          : { opacity: 0, y: 22, rotate: rotation * 1.6 }
      }
      whileInView={
        prefersReducedMotion
          ? undefined
          : {
              opacity: 1,
              y: focused ? -6 : 0,
              rotate: focused ? 0 : rotation,
              scale: focused ? 1.03 : 1,
            }
      }
      viewport={{ once: true, amount: 0.2 }}
      animate={
        prefersReducedMotion
          ? undefined
          : lockedBump > 0
            ? {
                x: [0, -5, 5, -3, 3, 0],
                rotate: rotation,
              }
            : {
                y: focused ? -6 : 0,
                rotate: focused ? 0 : rotation,
                scale: focused ? 1.03 : 1,
              }
      }
      whileHover={
        prefersReducedMotion || locked
          ? undefined
          : { y: -5, rotate: 0 }
      }
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        onClick={handleTap}
        aria-pressed={!locked ? focused : undefined}
        aria-label={
          locked
            ? `${caption || 'Locked frame'} — reserved for 10 December 2026`
            : `${caption || 'Polaroid photo'} — tap to ${focused ? 'rest' : 'straighten'}`
        }
        className="relative block w-full cursor-pointer rounded-[var(--radius-polaroid)] border border-[color:var(--color-border-paper)] bg-white p-3.5 pb-5 text-left shadow-[var(--shadow-polaroid)] transition-shadow hover:shadow-xl"
      >
        {/* Decorative translucent washi tape strip */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-xs bg-sakura-pink/65 backdrop-blur-xs"
        />

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-soft-pink/65">
          {locked ? (
            <div
              className="flex h-full w-full flex-col items-center justify-center gap-3 px-5 text-center"
              style={{
                background:
                  'linear-gradient(155deg, var(--color-soft-pink) 0%, var(--color-lavender) 100%)',
              }}
            >
              <motion.div
                animate={
                  prefersReducedMotion || lockedBump === 0
                    ? undefined
                    : { scale: [1, 1.12, 1] }
                }
                transition={{ duration: 0.35 }}
                className="flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-cream/85 text-ocean-blue shadow-xs"
              >
                <span className="font-serif text-4xl font-semibold">?</span>
              </motion.div>
              <div className="flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-ocean-blue">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{dateLabel || 'Waiting for the moment'}</span>
              </div>
              {subtext && (
                <p className="max-w-[205px] text-xs leading-relaxed text-[color:var(--color-ink-secondary)]">
                  {subtext}
                </p>
              )}
              {lockedBump > 0 && (
                <p className="font-hand text-base text-ocean-blue">
                  Waiting patiently for 10 · 12 · 2026 ♡
                </p>
              )}
            </div>
          ) : resolvedSrc ? (
            <img
              src={resolvedSrc}
              alt={alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            /* Clean blank Polaroid frame until local image is added */
            <div
              aria-label={alt || 'Blank image frame'}
              className="h-full w-full border border-[color:var(--color-border-paper)]/50"
              style={{
                background:
                  'linear-gradient(160deg, var(--color-cream) 0%, var(--color-soft-pink) 100%)',
              }}
            />
          )}
        </div>

        {(caption || dateLabel) && (
          <figcaption className="mt-3.5 px-1 text-center">
            {caption && (
              <p className="font-hand text-xl leading-snug text-deep-navy">
                {caption}
              </p>
            )}
            {dateLabel && !locked && (
              <p className="mt-1 text-xs tracking-wider text-[color:var(--color-ink-muted)] uppercase">
                {dateLabel}
              </p>
            )}
          </figcaption>
        )}
      </button>
    </motion.figure>
  )
}
