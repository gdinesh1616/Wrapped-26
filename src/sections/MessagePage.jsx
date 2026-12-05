import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react'
import { FlowerAnimation, SectionReveal } from '../components'
import {
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  submitNote,
} from '../services/messageService'

export function MessagePage() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('') // Honeypot field for basic bot filtering
  const [status, setStatus] = useState('idle') // idle | validationError | submitting | unconfigured | success | error
  const [feedback, setFeedback] = useState('')
  const prefersReducedMotion = useReducedMotion()

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'submitting') return

    setStatus('submitting')
    setFeedback('')

    const result = await submitNote({
      name,
      message,
      website,
    })

    if (result.ok && result.delivered) {
      setStatus('success')
      setFeedback('Your little note was sent. Thank you for sharing it ♡')
      setName('')
      setMessage('')
      return
    }

    if (result.kind === 'validation') {
      setStatus('validationError')
      setFeedback(result.error)
      return
    }

    if (result.kind === 'unconfigured') {
      setStatus('unconfigured')
      setFeedback(result.error)
      return
    }

    setStatus('error')
    setFeedback(result.error)
  }

  return (
    <section
      id="message-page"
      aria-labelledby="message-page-heading"
      className="relative bg-cream px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-xl">
        <SectionReveal className="text-center">
          <p className="font-hand text-2xl text-ocean-blue">Chapter 09</p>
          <h2
            id="message-page-heading"
            className="mt-1 font-serif text-4xl font-semibold text-deep-navy sm:text-5xl"
          >
            Okay, your turn now. ♡
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[color:var(--color-ink-secondary)]">
            I&apos;ve told you my favourite things. Now tell me what&apos;s going on in that little head of yours.
          </p>
        </SectionReveal>

        <SectionReveal variant="paper">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="paper-grain mt-10 space-y-5 rounded-[var(--radius-card)] border border-[color:var(--color-border-paper)] p-6 shadow-[var(--shadow-paper)] sm:p-8"
          >
            {/* Invisible anti-spam honeypot field */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="note-website">Website</label>
              <input
                id="note-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="note-name"
                className="block text-sm font-medium text-deep-navy"
              >
                Name{' '}
                <span className="text-xs font-normal text-[color:var(--color-ink-muted)]">
                  (optional)
                </span>
              </label>
              <input
                id="note-name"
                name="name"
                type="text"
                maxLength={MAX_NAME_LENGTH}
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (status === 'validationError') setStatus('idle')
                }}
                placeholder="Your name or nickname"
                disabled={status === 'submitting'}
                className="mt-1.5 w-full rounded-xl border border-[color:var(--color-border-paper)] bg-white px-4 py-3 text-base text-deep-navy placeholder:text-[color:var(--color-ink-muted)]/70 disabled:opacity-60"
              />
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="note-message"
                  className="block text-sm font-medium text-deep-navy"
                >
                  Message <span className="text-ocean-blue">*</span>
                </label>
                <span className="tabular-nums text-xs text-[color:var(--color-ink-muted)]">
                  {message.length} / {MAX_MESSAGE_LENGTH}
                </span>
              </div>
              <textarea
                id="note-message"
                name="message"
                rows={5}
                required
                maxLength={MAX_MESSAGE_LENGTH}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value)
                  if (status === 'validationError') setStatus('idle')
                }}
                aria-invalid={status === 'validationError'}
                aria-describedby="note-feedback"
                placeholder="Write anything on your mind..."
                disabled={status === 'submitting'}
                className="mt-1.5 w-full resize-y rounded-xl border border-[color:var(--color-border-paper)] bg-white px-4 py-3 text-base leading-relaxed text-deep-navy placeholder:text-[color:var(--color-ink-muted)]/70 disabled:opacity-60"
              />
            </div>

            <motion.button
              type="submit"
              disabled={status === 'submitting'}
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-deep-navy px-6 py-3 text-base font-semibold text-cream shadow-xs transition-colors hover:bg-ocean-blue disabled:cursor-not-allowed disabled:opacity-65"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Sending note...</span>
                </>
              ) : (
                <>
                  <span>Send me your little note ♡</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </motion.button>

            <div id="note-feedback" aria-live="polite">
              {status === 'validationError' && (
                <motion.p
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  className="flex items-start gap-2 rounded-xl border border-sakura-pink bg-soft-pink px-4 py-3 text-sm text-deep-navy"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-ocean-blue" aria-hidden="true" />
                  <span>{feedback}</span>
                </motion.p>
              )}

              {status === 'error' && (
                <motion.p
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  className="flex items-start gap-2 rounded-xl border border-sakura-pink bg-soft-pink px-4 py-3 text-sm text-deep-navy"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-ocean-blue" aria-hidden="true" />
                  <span>{feedback}</span>
                </motion.p>
              )}

              {status === 'unconfigured' && (
                <motion.p
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  className="flex items-start gap-2 rounded-xl border border-[color:var(--color-border-paper)] bg-white px-4 py-3 text-sm text-[color:var(--color-ink-secondary)]"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-ocean-blue" aria-hidden="true" />
                  <span>{feedback}</span>
                </motion.p>
              )}

              {status === 'success' && (
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-3 rounded-xl border border-[color:var(--color-border-paper)] bg-white px-4 py-5 text-center"
                >
                  <div className="flex items-center gap-2">
                    <FlowerAnimation size={38} variant="lavender" bloomOnMount delay={0.05} />
                    <FlowerAnimation size={52} variant="sakura" bloomOnMount />
                    <FlowerAnimation size={38} variant="lavender" bloomOnMount delay={0.12} />
                  </div>
                  <p className="flex items-center gap-1.5 text-sm font-medium text-deep-navy">
                    <CheckCircle2 className="h-4 w-4 text-ocean-blue" aria-hidden="true" />
                    <span>{feedback}</span>
                  </p>
                </motion.div>
              )}
            </div>
          </form>
        </SectionReveal>
      </div>
    </section>
  )
}
