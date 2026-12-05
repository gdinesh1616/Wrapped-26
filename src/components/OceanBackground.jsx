import { useReducedMotion } from 'framer-motion'

const BUBBLES = [
  { left: '12%', bottom: '10%', size: 8, duration: '7.5s', delay: '-1s', drift: '12px' },
  { left: '26%', bottom: '18%', size: 6, duration: '9s', delay: '-4s', drift: '-10px' },
  { left: '44%', bottom: '8%', size: 7, duration: '8.8s', delay: '-3s', drift: '8px' },
  { left: '62%', bottom: '22%', size: 5, duration: '9.4s', delay: '-6s', drift: '-8px' },
  { left: '72%', bottom: '14%', size: 9, duration: '8.2s', delay: '-2.5s', drift: '14px' },
  { left: '86%', bottom: '24%', size: 6, duration: '9.6s', delay: '-5.5s', drift: '-12px' },
]

/**
 * Deep-ocean twilight atmosphere with soft underwater light rays, waves, and bubbles.
 */
export function OceanBackground({
  children,
  showWaves = true,
  showBubbles = true,
  showLightRays = true,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      className={`relative overflow-hidden text-cream ${className}`}
      style={{
        background:
          'linear-gradient(180deg, var(--color-deep-navy) 0%, var(--color-ocean-blue) 58%, color-mix(in srgb, var(--color-ocean-blue) 76%, var(--color-lavender)) 100%)',
      }}
    >
      {/* Underwater diagonal light rays */}
      {showLightRays && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-28"
          style={{
            background:
              'linear-gradient(118deg, transparent 14%, color-mix(in srgb, var(--color-lavender) 26%, transparent) 24%, transparent 36%), linear-gradient(124deg, transparent 48%, color-mix(in srgb, var(--color-sakura-pink) 20%, transparent) 58%, transparent 72%)',
          }}
        />
      )}

      {/* Soft twilight radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 20% 12%, color-mix(in srgb, var(--color-lavender) 32%, transparent) 0%, transparent 48%), radial-gradient(circle at 82% 24%, color-mix(in srgb, var(--color-sakura-pink) 24%, transparent) 0%, transparent 44%)',
        }}
      />

      {/* Rising ocean bubbles */}
      {showBubbles && !prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {BUBBLES.map((bubble, idx) => (
            <span
              key={idx}
              className="animate-bubble-rise absolute rounded-full border border-lavender/45 bg-white/10"
              style={{
                left: bubble.left,
                bottom: bubble.bottom,
                width: bubble.size,
                height: bubble.size,
                '--bubble-duration': bubble.duration,
                '--bubble-delay': bubble.delay,
                '--bubble-drift': bubble.drift,
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10">{children}</div>

      {/* Gentle bottom wave silhouette */}
      {showWaves && (
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className={`pointer-events-none relative z-0 -mb-px block h-10 w-[108%] -ml-[4%] sm:h-14 ${
            prefersReducedMotion ? '' : 'animate-wave-sway'
          }`}
        >
          <path
            d="M0,48 C240,92 480,10 720,48 C960,86 1200,14 1440,48 L1440,100 L0,100 Z"
            fill="var(--color-cream)"
            fillOpacity="0.14"
          />
          <path
            d="M0,66 C300,24 620,96 940,56 C1180,28 1340,68 1440,58 L1440,100 L0,100 Z"
            fill="var(--color-cream)"
            fillOpacity="0.09"
          />
        </svg>
      )}
    </div>
  )
}
