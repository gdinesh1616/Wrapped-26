import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Film, Heart, MoonStar, Palette, Sparkles, WandSparkles } from 'lucide-react'
import {
  FlowerAnimation,
  PetalLayer,
  SectionReveal,
  SparkleLayer,
} from '../components'
import { BLUE_MOODS, FAVOURITES_CONTENT } from '../data/favourites'

const MOOD_BACKGROUNDS = {
  midnight:
    'linear-gradient(180deg, var(--color-blue-midnight) 0%, var(--color-deep-navy) 55%, var(--color-ocean-blue) 100%)',
  twilight:
    'linear-gradient(180deg, var(--color-deep-navy) 0%, var(--color-ocean-blue) 58%, var(--color-blue-twilight) 100%)',
  starlight:
    'linear-gradient(180deg, var(--color-ocean-blue) 0%, var(--color-blue-starlight) 65%, var(--color-deep-navy) 100%)',
}

const CONSTELLATION_STARS = [
  { cx: 36, cy: 48, r: 2.6 },
  { cx: 92, cy: 26, r: 3.1 },
  { cx: 152, cy: 56, r: 2.4 },
  { cx: 212, cy: 32, r: 3.4 },
  { cx: 268, cy: 62, r: 2.8 },
]

// Curated perimeter flower garden that blooms out further on each tap
const FLOWER_GARDEN = [
  { pos: 'top-4 left-4 sm:top-6 sm:left-7', size: 48, kind: 'botanical', variant: 'lavender', rotate: -10 },
  { pos: 'bottom-4 right-4 sm:bottom-6 sm:right-7', size: 48, kind: 'sakura', variant: 'sakura', rotate: 12 },
  // Wave 1 (+4 flowers)
  { pos: 'top-5 right-5 sm:top-6 sm:right-9', size: 44, kind: 'botanical', variant: 'cream', rotate: 14 },
  { pos: 'bottom-5 left-5 sm:bottom-6 sm:left-9', size: 42, kind: 'sakura', variant: 'lavender', rotate: -14 },
  { pos: 'top-3 left-1/4', size: 34, kind: 'sakura', variant: 'sakura', rotate: 8 },
  { pos: 'bottom-3 right-1/4', size: 36, kind: 'sakura', variant: 'cream', rotate: -8 },
  // Wave 2 (+5 flowers)
  { pos: 'top-1/3 left-3 sm:left-6', size: 40, kind: 'sakura', variant: 'cream', rotate: -18 },
  { pos: 'top-1/3 right-3 sm:right-6', size: 40, kind: 'botanical', variant: 'lavender', rotate: 16 },
  { pos: 'top-2 left-1/2 -translate-x-1/2', size: 32, kind: 'sakura', variant: 'lavender', rotate: 4 },
  { pos: 'bottom-2 left-1/3', size: 38, kind: 'botanical', variant: 'sakura', rotate: -6 },
  { pos: 'top-4 right-1/4', size: 34, kind: 'sakura', variant: 'lavender', rotate: 18 },
  // Wave 3 (+5 flowers)
  { pos: 'bottom-1/3 left-4 sm:left-8', size: 38, kind: 'botanical', variant: 'sakura', rotate: 12 },
  { pos: 'bottom-1/3 right-4 sm:right-8', size: 38, kind: 'sakura', variant: 'cream', rotate: -12 },
  { pos: 'top-14 left-14 sm:left-20', size: 30, kind: 'sakura', variant: 'lavender', rotate: 22 },
  { pos: 'bottom-14 right-14 sm:right-20', size: 32, kind: 'sakura', variant: 'sakura', rotate: -20 },
  { pos: 'top-14 right-14 sm:right-20', size: 30, kind: 'sakura', variant: 'cream', rotate: 15 },
  // Wave 4 (+4 flowers)
  { pos: 'bottom-14 left-14 sm:left-20', size: 32, kind: 'sakura', variant: 'cream', rotate: -15 },
  { pos: 'top-1/2 left-2 -translate-y-1/2', size: 34, kind: 'sakura', variant: 'sakura', rotate: -24 },
  { pos: 'top-1/2 right-2 -translate-y-1/2', size: 34, kind: 'sakura', variant: 'lavender', rotate: 24 },
  { pos: 'bottom-2 left-1/2 -translate-x-1/2', size: 32, kind: 'sakura', variant: 'sakura', rotate: 6 },
]

export function HisWorld() {
  const [selectedMood, setSelectedMood] = useState('twilight')
  const [wandLit, setWandLit] = useState(false)
  const [starCount, setStarCount] = useState(0)
  const [loveBloomCount, setLoveBloomCount] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const activeMood =
    BLUE_MOODS.find((mood) => mood.id === selectedMood) || BLUE_MOODS[1]

  return (
    <section
      id="his-world"
      aria-labelledby="his-world-heading"
      className="relative overflow-hidden px-5 py-20 text-cream transition-all duration-700 sm:px-8 sm:py-24"
      style={{
        background: MOOD_BACKGROUNDS[selectedMood],
      }}
    >
      {/* Ambient blue sky sparkles & floating petals */}
      <SparkleLayer count={8} color="lavender" />
      <PetalLayer density="light" tone="blue" />

      <div className="relative z-10 mx-auto max-w-4xl space-y-8">
        {/* Section Heading */}
        <SectionReveal className="text-center">
          <p className="font-hand text-2xl text-sakura-pink">Chapter 06</p>
          <h2
            id="his-world-heading"
            className="mt-1 font-serif text-4xl font-semibold text-white sm:text-5xl"
          >
            {FAVOURITES_CONTENT.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[color:var(--color-ink-on-dark-muted)]">
            {FAVOURITES_CONTENT.subtitle}
          </p>
        </SectionReveal>

        {/* Interactive Card 1: Shared Favourite Colour — Blue */}
        <SectionReveal variant="softScale">
          <div
            className="relative overflow-hidden rounded-[var(--radius-card)] border border-[color:var(--color-glass-border)] p-6 shadow-[var(--shadow-polaroid)] backdrop-blur-md sm:p-8"
            style={{ backgroundColor: 'var(--color-glass-blue)' }}
          >
            <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
              <div className="space-y-2.5 text-center md:text-left">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-lavender uppercase">
                  <Palette className="h-3.5 w-3.5 text-sakura-pink" aria-hidden="true" />
                  <span>Same wavelength</span>
                </span>
                <h3 className="font-serif text-3xl font-semibold text-white">
                  {FAVOURITES_CONTENT.sharedColourTitle}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-cream/90">
                  {FAVOURITES_CONTENT.sharedColourText}
                </p>
                <p className="font-hand text-xl text-sakura-pink">
                  {activeMood.note}
                </p>
              </div>

              {/* Overlapping interactive blue resonance circles */}
              <div className="flex flex-col items-center gap-4">
                <div className="relative flex h-24 w-44 items-center justify-center">
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { x: [-4, 4, -4], scale: [1, 1.04, 1] }
                    }
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="flex h-20 w-20 items-center justify-center rounded-full border border-white/35 bg-ocean-blue/90 text-xs font-medium text-cream shadow-lg backdrop-blur-xs"
                  >
                    His blue
                  </motion.div>
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { x: [4, -4, 4], scale: [1.03, 0.98, 1.03] }
                    }
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="-ml-5 flex h-20 w-20 items-center justify-center rounded-full border border-white/40 bg-lavender/35 text-xs font-medium text-white shadow-lg backdrop-blur-xs"
                  >
                    My blue
                  </motion.div>
                </div>

                {/* Blue atmosphere mood selector */}
                <div
                  role="group"
                  aria-label="Choose a shade of blue for this chapter"
                  className="flex flex-wrap justify-center gap-2"
                >
                  {BLUE_MOODS.map((mood) => {
                    const isActive = mood.id === selectedMood
                    return (
                      <button
                        key={mood.id}
                        type="button"
                        onClick={() => setSelectedMood(mood.id)}
                        aria-pressed={isActive}
                        className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                          isActive
                            ? 'border-white bg-cream text-deep-navy shadow-xs'
                            : 'border-white/25 bg-white/10 text-cream hover:bg-white/20'
                        }`}
                      >
                        {mood.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Interactive Two-Column Favourites: Harry Potter & Anime */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Harry Potter Constellation Spark Card */}
          <SectionReveal delay={0.06}>
            <div
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[color:var(--color-glass-border)] p-6 shadow-[var(--shadow-paper)] backdrop-blur-md"
              style={{ backgroundColor: 'var(--color-glass-blue)' }}
            >
              {/* Enchanted constellation backdrop */}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 90"
                className="pointer-events-none mb-4 h-20 w-full"
              >
                <motion.path
                  d="M36 48 L92 26 L152 56 L212 32 L268 62"
                  fill="none"
                  stroke="var(--color-cream)"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  animate={{ opacity: wandLit ? 0.85 : 0.24 }}
                  transition={{ duration: 0.45 }}
                />
                {CONSTELLATION_STARS.map((star, idx) => (
                  <motion.circle
                    key={idx}
                    cx={star.cx}
                    cy={star.cy}
                    r={wandLit ? star.r * 1.45 : star.r}
                    fill={wandLit ? 'var(--color-cream)' : 'var(--color-lavender)'}
                    animate={
                      wandLit && !prefersReducedMotion
                        ? { opacity: [0.65, 1, 0.65] }
                        : { opacity: wandLit ? 1 : 0.45 }
                    }
                    transition={
                      wandLit && !prefersReducedMotion
                        ? { duration: 1.8, repeat: Infinity, delay: idx * 0.2 }
                        : { duration: 0.35 }
                    }
                  />
                ))}
              </svg>

              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-lavender uppercase">
                  <Film className="h-3.5 w-3.5 text-sakura-pink" aria-hidden="true" />
                  <span>{FAVOURITES_CONTENT.movieSeries.badge}</span>
                </div>
                <h3 className="mt-1.5 font-serif text-3xl font-semibold text-white">
                  {FAVOURITES_CONTENT.movieSeries.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/90">
                  {FAVOURITES_CONTENT.movieSeries.caption}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <motion.button
                  type="button"
                  onClick={() => setWandLit((prev) => !prev)}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  aria-pressed={wandLit}
                  className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                    wandLit
                      ? 'border-cream bg-cream text-deep-navy shadow-[0_0_24px_color-mix(in_srgb,var(--color-cream)_55%,transparent)]'
                      : 'border-white/30 bg-white/10 text-cream hover:bg-white/20'
                  }`}
                >
                  <WandSparkles className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {wandLit
                      ? FAVOURITES_CONTENT.movieSeries.litLabel
                      : FAVOURITES_CONTENT.movieSeries.castLabel}
                  </span>
                </motion.button>

                <AnimatePresence>
                  {wandLit && (
                    <motion.span
                      initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                      animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                      className="font-hand text-lg text-sakura-pink"
                    >
                      Always magic ♡
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </SectionReveal>

          {/* Anime Twilight Sky Interactive Card */}
          <SectionReveal delay={0.12}>
            <div
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[color:var(--color-glass-border)] p-6 shadow-[var(--shadow-paper)] backdrop-blur-md"
              style={{ backgroundColor: 'var(--color-glass-blue)' }}
            >
              {/* Original anime-inspired crescent moon & shooting star canvas */}
              <div className="relative mb-4 h-20 w-full overflow-hidden rounded-xl border border-white/15 bg-deep-navy/55">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 84"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  <circle cx="246" cy="26" r="14" fill="var(--color-cream)" fillOpacity="0.9" />
                  <circle cx="252" cy="22" r="12" fill="var(--color-deep-navy)" />
                  <path
                    d="M0 84 L0 64 Q70 46 135 66 T300 56 L300 84 Z"
                    fill="var(--color-ocean-blue)"
                    fillOpacity="0.7"
                  />
                </svg>

                {/* Shooting star streak triggered on tap */}
                <AnimatePresence>
                  {starCount > 0 && !prefersReducedMotion && (
                    <motion.span
                      key={starCount}
                      aria-hidden="true"
                      initial={{ x: -30, y: 8, opacity: 0 }}
                      animate={{ x: 290, y: 52, opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute top-2 left-0 h-0.5 w-16 rounded-full bg-cream shadow-[0_0_12px_var(--color-cream)]"
                    />
                  )}
                </AnimatePresence>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-lavender uppercase">
                  <MoonStar className="h-3.5 w-3.5 text-sakura-pink" aria-hidden="true" />
                  <span>{FAVOURITES_CONTENT.anime.badge}</span>
                </div>
                <h3 className="mt-1.5 font-serif text-3xl font-semibold text-white">
                  {FAVOURITES_CONTENT.anime.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/90">
                  {FAVOURITES_CONTENT.anime.caption}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <motion.button
                  type="button"
                  onClick={() => setStarCount((c) => c + 1)}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-white/20"
                >
                  <Sparkles className="h-4 w-4 text-lavender" aria-hidden="true" />
                  <span>{FAVOURITES_CONTENT.anime.triggerLabel}</span>
                </motion.button>

                {starCount > 0 && (
                  <span className="font-hand text-lg text-lavender">
                    {starCount} {starCount === 1 ? 'wish made' : 'wishes made'} ☆
                  </span>
                )}
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Creative Centerpiece: Animated Japanese "I love you" (愛してる) */}
        <SectionReveal variant="softScale">
          <motion.button
            type="button"
            onClick={() => setLoveBloomCount((c) => c + 1)}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.01 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
            aria-label="愛してる — I love you. Tap to bloom sakura flowers."
            className="group relative block w-full cursor-pointer overflow-hidden rounded-[28px] border border-[color:var(--color-glass-border)] px-6 py-12 text-center shadow-[0_24px_60px_-16px_var(--color-deep-navy)] backdrop-blur-xl sm:px-10 sm:py-14"
            style={{
              backgroundColor: 'var(--color-glass-blue)',
              boxShadow:
                'inset 0 1px 1px color-mix(in srgb, var(--color-white) 30%, transparent), 0 22px 54px -16px var(--color-deep-navy)',
            }}
          >
            {/* Soft pulsing aura behind the kanji */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [0.95, 1.08, 0.95], opacity: [0.3, 0.55, 0.3] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              style={{ background: 'var(--color-lavender)' }}
            />

            {/* Extra drifting petals once blooming begins */}
            {loveBloomCount > 0 && (
              <PetalLayer
                density={loveBloomCount >= 2 ? 'medium' : 'light'}
                tone="sakura"
                className="opacity-85"
              />
            )}

            {/* Progressive flower garden blooming around the edges on each click */}
            {FLOWER_GARDEN.slice(
              0,
              Math.min(FLOWER_GARDEN.length, 2 + loveBloomCount * 5)
            ).map((flower, idx) => (
              <div
                key={`garden-${idx}-${idx >= 2 ? 'bloom' : loveBloomCount}`}
                aria-hidden="true"
                className={`pointer-events-none absolute z-0 opacity-90 ${flower.pos} ${
                  prefersReducedMotion ? '' : 'animate-gentle-float'
                }`}
                style={{ transform: `rotate(${flower.rotate}deg)` }}
              >
                <FlowerAnimation
                  size={flower.size}
                  kind={flower.kind}
                  variant={flower.variant}
                  bloomOnMount
                  delay={(idx % 5) * 0.06}
                />
              </div>
            ))}

            <div className="relative z-10 flex flex-col items-center py-2">
              {/* Staggered animated Japanese characters */}
              <div
                className="flex items-center justify-center gap-2 sm:gap-4"
                style={{
                  fontFamily:
                    "'Hiragino Mincho ProN', 'Yu Mincho', 'Noto Serif JP', var(--font-serif)",
                }}
              >
                {FAVOURITES_CONTENT.japaneseLove.characters.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, y: 16, scale: 0.88 }
                    }
                    whileInView={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 1, y: 0, scale: 1 }
                    }
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    <motion.span
                      animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : {
                              duration: 3.4,
                              repeat: Infinity,
                              delay: idx * 0.25,
                              ease: 'easeInOut',
                            }
                      }
                      className="inline-block text-5xl font-semibold tracking-wider text-white drop-shadow-[0_0_20px_color-mix(in_srgb,var(--color-lavender)_65%,transparent)] sm:text-7xl"
                    >
                      {char}
                    </motion.span>
                  </motion.span>
                ))}
              </div>

              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="mt-4 text-xs font-semibold tracking-[0.25em] text-lavender uppercase"
              >
                {FAVOURITES_CONTENT.japaneseLove.romaji}
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, delay: 0.65 }}
                className="mt-2 flex items-center gap-2"
              >
                <Heart
                  className="h-5 w-5 fill-sakura-pink text-sakura-pink"
                  aria-hidden="true"
                />
                <span className="font-serif text-3xl italic text-sakura-pink sm:text-4xl">
                  {FAVOURITES_CONTENT.japaneseLove.english}
                </span>
                <Heart
                  className="h-5 w-5 fill-sakura-pink text-sakura-pink"
                  aria-hidden="true"
                />
              </motion.div>

              <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-[11px] font-medium text-cream/90 transition-colors group-hover:bg-white/20">
                <Sparkles className="h-3 w-3 text-sakura-pink" aria-hidden="true" />
                <span>
                  {loveBloomCount > 0
                    ? `Bloomed ${loveBloomCount}× for you ♡`
                    : FAVOURITES_CONTENT.japaneseLove.tapHint}
                </span>
              </span>
            </div>
          </motion.button>
        </SectionReveal>
      </div>
    </section>
  )
}
