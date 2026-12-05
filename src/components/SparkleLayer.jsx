import { useReducedMotion } from 'framer-motion'

const SPARKLE_PRESETS = [
  { left: '12%', top: '18%', size: 12, duration: '3.4s', delay: '0s' },
  { left: '26%', top: '34%', size: 9, duration: '4.1s', delay: '-1.2s' },
  { left: '42%', top: '14%', size: 14, duration: '3.8s', delay: '-2.1s' },
  { left: '61%', top: '26%', size: 10, duration: '4.4s', delay: '-0.7s' },
  { left: '78%', top: '16%', size: 13, duration: '3.5s', delay: '-1.9s' },
  { left: '86%', top: '42%', size: 9, duration: '4.6s', delay: '-2.8s' },
  { left: '18%', top: '68%', size: 11, duration: '3.9s', delay: '-1.5s' },
  { left: '72%', top: '72%', size: 12, duration: '4.2s', delay: '-0.4s' },
]

/**
 * Subtle twinkling 4-point star sparkles for twilight and night sky scenes.
 */
export function SparkleLayer({ count = 6, color = 'cream', className = '' }) {
  const prefersReducedMotion = useReducedMotion()
  const items = SPARKLE_PRESETS.slice(0, Math.min(count, SPARKLE_PRESETS.length))
  const fillColor =
    color === 'sakura'
      ? 'var(--color-sakura-pink)'
      : color === 'lavender'
        ? 'var(--color-lavender)'
        : 'var(--color-cream)'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {items.map((sparkle, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          width={sparkle.size}
          height={sparkle.size}
          className={`absolute ${prefersReducedMotion ? 'opacity-50' : 'animate-sparkle-twinkle'}`}
          style={{
            left: sparkle.left,
            top: sparkle.top,
            '--sparkle-duration': sparkle.duration,
            '--sparkle-delay': sparkle.delay,
          }}
        >
          <path
            d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
            fill={fillColor}
          />
        </svg>
      ))}
    </div>
  )
}
