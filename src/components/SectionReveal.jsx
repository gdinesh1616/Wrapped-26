import { motion, useReducedMotion } from 'framer-motion'

const VARIANTS = {
  fadeUp: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
  softScale: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1 },
  },
  paper: {
    hidden: { opacity: 0, y: 16, rotate: -0.6 },
    visible: { opacity: 1, y: 0, rotate: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
}

/**
 * Viewport-aware reveal wrapper that respects prefers-reduced-motion.
 */
export function SectionReveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = 0.65,
  className = '',
  as = 'div',
}) {
  const prefersReducedMotion = useReducedMotion()
  const MotionTag = motion[as] || motion.div
  const selected = VARIANTS[variant] || VARIANTS.fadeUp

  if (prefersReducedMotion) {
    const StaticTag = as
    return <StaticTag className={className}>{children}</StaticTag>
  }

  return (
    <MotionTag
      className={className}
      initial={selected.hidden}
      whileInView={selected.visible}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </MotionTag>
  )
}
