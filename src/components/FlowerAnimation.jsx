import { motion, useReducedMotion } from 'framer-motion'

const PETAL_ANGLES = [0, 72, 144, 216, 288]

/**
 * Reusable sakura / botanical flower SVG with notched sakura petals and gentle bloom.
 * Supports `kind`: 'sakura' | 'botanical' | 'cluster'
 */
export function FlowerAnimation({
  size = 56,
  variant = 'sakura',
  kind = 'sakura',
  bloomOnMount = false,
  delay = 0,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion()

  const petalColor =
    variant === 'lavender'
      ? 'var(--color-lavender)'
      : variant === 'cream'
        ? 'var(--color-cream)'
        : 'var(--color-sakura-pink)'

  const centerColor =
    variant === 'lavender'
      ? 'var(--color-ocean-blue)'
      : 'var(--color-sakura-accent)'

  const bloomAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { scale: 0.62, rotate: -16, opacity: 0 },
        ...(bloomOnMount
          ? { animate: { scale: 1, rotate: 0, opacity: 1 } }
          : {
              whileInView: { scale: 1, rotate: 0, opacity: 1 },
              viewport: { once: true, amount: 0.35 },
            }),
        transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
      }

  if (kind === 'botanical') {
    return (
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 88 88"
        width={size}
        height={size}
        className={`shrink-0 ${className}`}
        {...bloomAnimation}
      >
        {/* Stem & twin leaves */}
        <path
          d="M44 76 C44 60, 44 48, 44 36"
          stroke="var(--color-ocean-blue)"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M44 62 C32 60, 26 52, 28 45 C35 46, 42 52, 44 62 Z"
          fill="var(--color-lavender)"
          fillOpacity="0.7"
        />
        <path
          d="M44 56 C56 54, 62 46, 60 39 C53 40, 46 46, 44 56 Z"
          fill="var(--color-sakura-pink)"
          fillOpacity="0.65"
        />
        <g transform="translate(44 30)">
          {PETAL_ANGLES.map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path
                d="M0 -4 C7 -13, 9 -20, 2 -23 L0 -20 L-2 -23 C-9 -20, -7 -13, 0 -4 Z"
                fill={petalColor}
                stroke="var(--color-white)"
                strokeOpacity="0.7"
                strokeWidth="0.9"
              />
            </g>
          ))}
          <circle cx="0" cy="0" r="4.5" fill="var(--color-cream)" />
          <circle cx="0" cy="0" r="2.3" fill={centerColor} />
        </g>
      </motion.svg>
    )
  }

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 80 80"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      {...bloomAnimation}
    >
      <g transform="translate(40 40)">
        {PETAL_ANGLES.map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            {/* Notched sakura petal silhouette */}
            <path
              d="M0 -5 C8 -16, 12 -28, 3 -33 L0 -29 L-3 -33 C-12 -28, -8 -16, 0 -5 Z"
              fill={petalColor}
              stroke="var(--color-white)"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <path
              d="M0 -8 L0 -22"
              stroke={centerColor}
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        ))}
        <circle cx="0" cy="0" r="6.5" fill="var(--color-cream)" />
        <circle cx="0" cy="0" r="3.4" fill={centerColor} />
      </g>
    </motion.svg>
  )
}
