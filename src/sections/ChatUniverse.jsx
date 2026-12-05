import { motion, useReducedMotion } from 'framer-motion'
import { MessageCircleHeart } from 'lucide-react'
import { ChatBubble, SectionReveal } from '../components'
import { CHAT_EXCERPTS, EMOJI_HIGHLIGHTS } from '../data/messages'
import { REPEATED_PHRASES } from '../data/statistics'

export function ChatUniverse() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="chat-universe"
      aria-labelledby="chat-universe-heading"
      className="relative bg-cream px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-3xl space-y-12">
        <SectionReveal className="text-center">
          <p className="font-hand text-2xl text-ocean-blue">Chapter 04</p>
          <h2
            id="chat-universe-heading"
            className="mt-1 font-serif text-4xl font-semibold text-deep-navy sm:text-5xl"
          >
            Our chat universe
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[color:var(--color-ink-secondary)]">
            Real moments from our chats, paired with the little words that echoed most often.
          </p>
        </SectionReveal>

        {/* Scrapbook chat composition with staggered bubble sequence */}
        <SectionReveal>
          <div className="paper-grain rounded-[var(--radius-card)] border border-[color:var(--color-border-paper)] p-5 shadow-[var(--shadow-paper)] sm:p-8">
            <div className="mb-5 flex items-center justify-between border-b border-[color:var(--color-border-paper)] pb-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-ocean-blue">
                <MessageCircleHeart className="h-4 w-4" aria-hidden="true" />
                <span>Saved from our chats</span>
              </div>
              <span className="rounded-full bg-soft-pink px-3 py-0.5 text-[11px] font-medium text-deep-navy">
                Our words
              </span>
            </div>

            <div className="space-y-4">
              {CHAT_EXCERPTS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={
                    prefersReducedMotion
                      ? undefined
                      : {
                          opacity: 0,
                          y: 16,
                          x: item.align === 'right' ? 12 : -12,
                        }
                  }
                  whileInView={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 1, y: 0, x: 0 }
                  }
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <ChatBubble
                    type={item.type}
                    sender={item.sender}
                    align={item.align}
                    text={item.text}
                    label={item.label}
                    audioSrc={item.audioSrc}
                    durationLabel={item.durationLabel}
                    placeholderHint={item.placeholderHint}
                    timestamp={item.timestamp}
                    note={item.note}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* Confirmed repeated phrase counts from the report */}
        <SectionReveal>
          <div className="rounded-[var(--radius-card)] border border-[color:var(--color-border-paper)] bg-soft-pink/55 p-6 shadow-[var(--shadow-paper)] sm:p-8">
            <div className="text-center">
              <h3 className="font-serif text-2xl font-semibold text-deep-navy sm:text-3xl">
                Little words on repeat
              </h3>
              <p className="mt-1.5 text-sm text-[color:var(--color-ink-secondary)]">
                Frequently repeated ordinary words from our chats:
              </p>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {REPEATED_PHRASES.map((entry, idx) => (
                <motion.li
                  key={entry.phrase}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, scale: 0.92 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }
                  }
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center justify-between rounded-2xl border border-[color:var(--color-border-paper)] bg-white px-4 py-3 shadow-xs"
                >
                  <span className="font-hand text-2xl text-deep-navy">
                    {entry.phrase}
                  </span>
                  <span className="tabular-nums rounded-full bg-lavender/65 px-2.5 py-0.5 text-xs font-semibold text-ocean-blue">
                    {entry.count}
                  </span>
                </motion.li>
              ))}
            </ul>

            {EMOJI_HIGHLIGHTS.length > 0 && (
              <div className="mt-6 border-t border-[color:var(--color-border-paper)] pt-5">
                <p className="mb-3 text-center text-xs font-semibold tracking-wider text-ocean-blue uppercase">
                  Emoji highlights
                </p>
                <div className="flex flex-wrap justify-center gap-2.5">
                  {EMOJI_HIGHLIGHTS.map((item) => (
                    <span
                      key={item.label}
                      className="rounded-full border border-[color:var(--color-border-paper)] bg-white px-3.5 py-1.5 text-sm text-deep-navy"
                    >
                      {item.emoji} {item.label} · {item.count}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
