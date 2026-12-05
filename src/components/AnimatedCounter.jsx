import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

/**
 * Viewport-triggered (or mount-triggered) number counter that animates once
 * with clean inline baseline alignment and tabular numerals.
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 1.3,
  triggerOnMount = false,
  className = '',
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.35 })
  const prefersReducedMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? value : 0
  )

  const shouldRun = triggerOnMount || isInView

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value)
      return undefined
    }

    if (!shouldRun) return undefined

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        setDisplayValue(latest)
      },
      onComplete() {
        setDisplayValue(value)
      },
    })

    return () => controls.stop()
  }, [shouldRun, prefersReducedMotion, value, duration])

  const roundedValue =
    decimals === 0 ? Math.round(Number(displayValue)) : Number(displayValue)

  const formatted = roundedValue.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span ref={ref} className={`tabular-nums inline ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
