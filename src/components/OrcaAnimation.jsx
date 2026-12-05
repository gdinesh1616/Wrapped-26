import { motion, useReducedMotion } from 'framer-motion'

/**
 * Original friendly vector orca illustration with gentle swimming motion.
 */
export function OrcaAnimation({
  size = 180,
  direction = 'right',
  tone = 'dark',
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion()
  const height = Math.round(size * 0.56)

  const bodyFill =
    tone === 'light' ? 'var(--color-ocean-blue)' : 'var(--color-deep-navy)'
  const bellyFill = 'var(--color-cream)'
  const saddleFill =
    tone === 'light' ? 'var(--color-lavender)' : 'var(--color-soft-pink)'

  return (
    <motion.div
      className={`inline-flex items-center justify-center ${
        prefersReducedMotion ? '' : 'animate-orca-glide'
      } ${className}`}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 124"
        width={size}
        height={height}
        style={{
          transform: direction === 'left' ? 'scaleX(-1)' : undefined,
        }}
      >
        {/* Dorsal fin */}
        <path
          d="M102 42 C96 16, 114 8, 122 38 Z"
          fill={bodyFill}
        />

        {/* Tail flukes */}
        <path
          d="M36 68 C20 56, 10 44, 18 40 C26 37, 36 52, 46 63 C34 73, 24 90, 14 86 C6 82, 20 72, 36 68 Z"
          fill={bodyFill}
        />

        {/* Main sleek body */}
        <path
          d="M40 65 C62 41, 106 33, 152 40 C180 44, 200 56, 202 69 C203 80, 182 88, 146 88 C108 88, 68 78, 40 65 Z"
          fill={bodyFill}
        />

        {/* Soft saddle patch behind dorsal fin */}
        <path
          d="M84 44 C94 39, 108 39, 114 45 C104 49, 92 49, 84 44 Z"
          fill={saddleFill}
          fillOpacity="0.45"
        />

        {/* Cream belly & throat sweep */}
        <path
          d="M104 82 C130 88, 174 87, 198 73 C190 83, 166 90, 134 89 C119 88, 110 85, 104 82 Z"
          fill={bellyFill}
        />
        <path
          d="M148 76 C164 68, 184 68, 198 73 C186 83, 162 85, 142 82 Z"
          fill={bellyFill}
        />

        {/* Iconic oval eye patch */}
        <ellipse
          cx="166"
          cy="56"
          rx="11"
          ry="6"
          transform="rotate(-12 166 56)"
          fill={bellyFill}
        />

        {/* Gentle eye */}
        <circle cx="176" cy="61" r="2.2" fill={bellyFill} />
        <circle cx="176.6" cy="60.4" r="0.8" fill={bodyFill} />

        {/* Pectoral fin */}
        <path
          d="M132 76 C126 92, 112 100, 106 94 C102 89, 114 78, 124 74 Z"
          fill={bodyFill}
        />
      </svg>
    </motion.div>
  )
}
