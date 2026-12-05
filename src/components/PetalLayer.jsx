import { useReducedMotion } from 'framer-motion'

const PETAL_PRESETS = [
  { left: '6%', size: 14, duration: '14s', delay: '-2s', sway: '44px', rotate: '240deg', opacity: 0.72 },
  { left: '16%', size: 11, duration: '17s', delay: '-7s', sway: '-36px', rotate: '190deg', opacity: 0.6 },
  { left: '27%', size: 15, duration: '15s', delay: '-4s', sway: '52px', rotate: '280deg', opacity: 0.78 },
  { left: '39%', size: 12, duration: '18s', delay: '-10s', sway: '-42px', rotate: '210deg', opacity: 0.56 },
  { left: '51%', size: 14, duration: '13.5s', delay: '-1s', sway: '38px', rotate: '250deg', opacity: 0.72 },
  { left: '64%', size: 11, duration: '16.5s', delay: '-8s', sway: '-48px', rotate: '220deg', opacity: 0.64 },
  { left: '76%', size: 15, duration: '14.5s', delay: '-5s', sway: '40px', rotate: '275deg', opacity: 0.74 },
  { left: '88%', size: 12, duration: '17.5s', delay: '-11s', sway: '-34px', rotate: '205deg', opacity: 0.62 },
  { left: '46%', size: 10, duration: '19s', delay: '-13s', sway: '28px', rotate: '180deg', opacity: 0.5 },
  { left: '93%', size: 13, duration: '15.5s', delay: '-6s', sway: '-44px', rotate: '235deg', opacity: 0.66 },
]

/**
 * Lightweight, GPU-friendly drifting sakura petal layer.
 * Caps DOM elements and disables motion when prefers-reduced-motion is active.
 */
export function PetalLayer({ density = 'light', tone = 'sakura', className = '' }) {
  const prefersReducedMotion = useReducedMotion()
  const count = density === 'medium' ? 10 : density === 'minimal' ? 4 : 7
  const petals = PETAL_PRESETS.slice(0, count)

  const fillVar =
    tone === 'blue'
      ? 'var(--color-sky-petal)'
      : tone === 'lavender'
        ? 'var(--color-lavender)'
        : 'var(--color-sakura-pink)'

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      >
        {petals.slice(0, 4).map((petal, index) => (
          <svg
            key={index}
            viewBox="0 0 24 24"
            width={petal.size}
            height={petal.size}
            className="absolute"
            style={{
              left: petal.left,
              top: `${14 + index * 21}%`,
              opacity: 0.45,
              transform: `rotate(${index * 35}deg)`,
            }}
          >
            <path
              d="M12 2C15.5 6.5 19 10.5 18 15.5C17 19.5 14 21.5 12 22C10 21.5 7 19.5 6 15.5C5 10.5 8.5 6.5 12 2Z"
              fill={fillVar}
            />
          </svg>
        ))}
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {petals.map((petal, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          width={petal.size}
          height={petal.size}
          className="animate-petal-drift absolute -top-6"
          style={{
            left: petal.left,
            '--petal-duration': petal.duration,
            '--petal-delay': petal.delay,
            '--petal-sway': petal.sway,
            '--petal-rotate': petal.rotate,
            '--petal-opacity': petal.opacity,
          }}
        >
          <path
            d="M12 2C15.5 6.5 19 10.5 18 15.5C17 19.5 14 21.5 12 22C10 21.5 7 19.5 6 15.5C5 10.5 8.5 6.5 12 2Z"
            fill={fillVar}
          />
        </svg>
      ))}
    </div>
  )
}
