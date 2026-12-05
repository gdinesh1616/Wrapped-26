import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { scrollToSection } from '../utils/smoothScroll'

/**
 * Discreet top scroll-progress bar and active chapter indicator.
 */
export function ScrollProgress({
  chapters = [],
  totalChapters,
  label = 'Story progress',
}) {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const [activeId, setActiveId] = useState(chapters[0]?.id || '')
  const totalCount = totalChapters ?? chapters.length

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  })

  useEffect(() => {
    if (!chapters.length || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const elements = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter(Boolean)

    if (!elements.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-32% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [chapters])

  const activeChapter =
    chapters.find((chapter) => chapter.id === activeId) || chapters[0]

  return (
    <>
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 bg-soft-pink/55 backdrop-blur-xs"
        aria-label={label}
      >
        <motion.div
          className="h-full origin-left rounded-r-full"
          style={{
            scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
            background:
              'linear-gradient(90deg, var(--color-sakura-pink) 0%, var(--color-lavender) 52%, var(--color-ocean-blue) 100%)',
          }}
        />
      </div>

      {/* Discreet floating chapter indicator */}
      {activeChapter && (
        <div
          aria-live="polite"
          className="pointer-events-none fixed top-3 right-3 z-40 rounded-full border border-[color:var(--color-border-paper)] bg-cream/85 px-3 py-1 text-[11px] font-medium text-deep-navy shadow-xs backdrop-blur-sm sm:right-5"
        >
          <span className="tabular-nums text-ocean-blue">
            {String(activeChapter.number).padStart(2, '0')} / {totalCount}
          </span>
          <span className="mx-1.5 text-[color:var(--color-ink-muted)]" aria-hidden="true">
            ·
          </span>
          <span>{activeChapter.title}</span>
        </div>
      )}

      {/* Subtle desktop chapter jump dots */}
      {chapters.length > 0 && (
        <nav
          aria-label="Story chapters"
          className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-[color:var(--color-border-paper)] bg-cream/75 px-1.5 py-2.5 shadow-xs backdrop-blur-sm lg:flex"
        >
          {chapters.map((chapter) => {
            const isActive = chapter.id === activeChapter?.id
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  scrollToSection(chapter.id)
                }}
                aria-label={`Jump to chapter ${chapter.number}: ${chapter.title}`}
                aria-current={isActive ? 'location' : undefined}
                title={`${chapter.number}. ${chapter.title}`}
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? 'h-4 w-2 bg-ocean-blue'
                    : 'h-2 w-2 bg-sakura-pink hover:bg-ocean-blue/70'
                }`}
              />
            )
          })}
        </nav>
      )}
    </>
  )
}
