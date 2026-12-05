import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Envelope, PetalLayer, SectionReveal } from '../components'
import { LETTER_CONTENT } from '../data/letter'

function renderParagraphContent(paragraph) {
  if (typeof paragraph === 'string') {
    return paragraph
  }

  return paragraph.segments.map((segment, index) => {
    if (segment.bold) {
      return (
        <strong key={index} className="font-bold text-deep-navy">
          {segment.text}
        </strong>
      )
    }
    if (segment.italic) {
      return (
        <em key={index} className="italic">
          {segment.text}
        </em>
      )
    }
    return <span key={index}>{segment.text}</span>
  })
}

export function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="love-letter"
      aria-labelledby="love-letter-heading"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
      style={{
        background:
          'linear-gradient(180deg, var(--color-soft-pink) 0%, var(--color-cream) 100%)',
      }}
    >
      <PetalLayer density="minimal" tone="sakura" />

      <div className="relative z-10 mx-auto max-w-2xl">
        <SectionReveal className="mb-10 text-center">
          <p className="font-hand text-2xl text-ocean-blue">Chapter 08</p>
          <h2
            id="love-letter-heading"
            className="mt-1 font-serif text-4xl font-semibold text-deep-navy sm:text-5xl"
          >
            A letter from me to you
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base text-[color:var(--color-ink-secondary)]">
            Tap the seal to unfold the note inside.
          </p>
        </SectionReveal>

        <SectionReveal variant="softScale">
          <Envelope
            isOpen={isOpen}
            onToggle={() => setIsOpen((prev) => !prev)}
            sealText={LETTER_CONTENT.sealText}
            closedLabel="Tap to open the envelope ♡"
            openLabel="Fold letter back"
          >
            <article className="space-y-4 text-left">
              {LETTER_CONTENT.isPlaceholder && (
                <div className="inline-block rounded-full bg-soft-pink px-3 py-1 text-[11px] font-medium text-ocean-blue">
                  Editable letter space
                </div>
              )}

              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="font-hand text-2xl font-semibold text-ocean-blue sm:text-3xl"
              >
                {LETTER_CONTENT.salutation}
              </motion.p>

              <div className="space-y-4 font-hand text-xl leading-relaxed text-deep-navy sm:text-2xl">
                {LETTER_CONTENT.paragraphs.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.12 + idx * 0.06 }}
                  >
                    {renderParagraphContent(paragraph)}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.16 + LETTER_CONTENT.paragraphs.length * 0.06,
                }}
                className="pt-3 font-hand text-xl text-ocean-blue sm:text-2xl"
              >
                <p>{LETTER_CONTENT.closing}</p>
                <p className="mt-1 font-bold text-deep-navy">
                  {LETTER_CONTENT.signature}
                </p>
              </motion.div>
            </article>
          </Envelope>
        </SectionReveal>
      </div>
    </section>
  )
}
