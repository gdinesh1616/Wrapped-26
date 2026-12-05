import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronDown, Mic, Pause, Play } from 'lucide-react'

const WAVEFORM_BARS = [
  32, 58, 44, 78, 92, 62, 48, 84, 96, 68, 42, 74, 88, 54, 40, 72, 86, 56, 38, 66,
  50, 76, 44, 34,
]

function resolveAssetUrl(src) {
  if (!src) return null
  if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) {
    return src
  }
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const normalizedSrc = src.startsWith('/') ? src.slice(1) : src
  return `${normalizedBase}${normalizedSrc}`
}

function formatSeconds(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '0:00'
  const mins = Math.floor(totalSeconds / 60)
  const secs = Math.floor(totalSeconds % 60)
  return `${mins}:${String(secs).padStart(2, '0')}`
}

/**
 * Scrapbook-styled chat bubble supporting text excerpts, tap-to-reveal notes,
 * and voice note recordings (with a clean temporary voice placeholder mode).
 */
export function ChatBubble({
  type = 'text',
  sender,
  text,
  label,
  audioSrc,
  durationLabel = '0:00',
  placeholderHint = 'Voice recording waiting to be added',
  timestamp,
  note,
  align = 'left',
  className = '',
}) {
  const [expanded, setExpanded] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [showSlotMessage, setShowSlotMessage] = useState(false)

  const audioRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const isRight = align === 'right'
  const isInteractive = Boolean(note)
  const resolvedAudioSrc = resolveAssetUrl(audioSrc)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined

    const onLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration)
      }
    }
    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
      if (audio.duration > 0) {
        setProgress(audio.currentTime / audio.duration)
      }
    }
    const onEnded = () => {
      setIsPlaying(false)
      setProgress(0)
      setCurrentTime(0)
    }

    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('ended', onEnded)
    }
  }, [resolvedAudioSrc])

  const handleToggleVoice = async () => {
    if (!resolvedAudioSrc || !audioRef.current) {
      setShowSlotMessage((prev) => !prev)
      return
    }

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
      return
    }

    try {
      await audioRef.current.play()
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
    }
  }

  const bubbleClasses = isRight
    ? 'rounded-2xl rounded-br-sm border border-[color:var(--color-border-paper)] bg-soft-pink text-deep-navy'
    : 'rounded-2xl rounded-bl-sm border border-[color:var(--color-border-paper)] bg-white text-deep-navy'

  if (type === 'voice') {
    const displayTime = isPlaying
      ? formatSeconds(currentTime)
      : duration > 0
        ? formatSeconds(duration)
        : durationLabel

    return (
      <div className={`flex w-full ${isRight ? 'justify-end' : 'justify-start'} ${className}`}>
        <div
          className={`w-full max-w-[90%] px-4 py-3.5 text-left shadow-[var(--shadow-paper)] sm:max-w-[78%] ${bubbleClasses}`}
        >
          {resolvedAudioSrc && (
            <audio ref={audioRef} src={resolvedAudioSrc} preload="metadata" />
          )}

          <div className="mb-2 flex items-center justify-between gap-2">
            {sender && (
              <span className="text-[11px] font-semibold tracking-wide text-[color:var(--color-ink-muted)] uppercase">
                {sender}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-soft-pink/80 px-2.5 py-0.5 text-[11px] font-medium text-ocean-blue">
              <Mic className="h-3 w-3" aria-hidden="true" />
              <span>Voice message</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleVoice}
              aria-label={
                resolvedAudioSrc
                  ? isPlaying
                    ? 'Pause voice message'
                    : 'Play voice message'
                  : 'Voice recording placeholder'
              }
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-deep-navy text-cream shadow-xs transition-colors hover:bg-ocean-blue"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <div className="min-w-0 flex-1">
              <div
                aria-hidden="true"
                className="flex h-8 items-center gap-[3px]"
              >
                {WAVEFORM_BARS.map((heightPct, idx) => {
                  const barRatio = idx / WAVEFORM_BARS.length
                  const isActiveBar = resolvedAudioSrc && barRatio <= progress
                  return (
                    <motion.span
                      key={idx}
                      className={`w-1 flex-1 rounded-full transition-colors ${
                        isActiveBar
                          ? 'bg-ocean-blue'
                          : 'bg-sakura-pink/80'
                      }`}
                      style={{ height: `${heightPct}%` }}
                      animate={
                        isPlaying && !prefersReducedMotion
                          ? { scaleY: [0.85, 1.15, 0.9] }
                          : { scaleY: 1 }
                      }
                      transition={
                        isPlaying && !prefersReducedMotion
                          ? {
                              duration: 0.6,
                              repeat: Infinity,
                              delay: (idx % 5) * 0.08,
                              ease: 'easeInOut',
                            }
                          : undefined
                      }
                    />
                  )
                })}
              </div>

              <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-[color:var(--color-ink-muted)]">
                <span className="truncate">{label || 'Voice note'}</span>
                <span className="tabular-nums shrink-0 font-medium text-ocean-blue">
                  {resolvedAudioSrc ? displayTime : 'Audio slot'}
                </span>
              </div>
            </div>
          </div>

          {!resolvedAudioSrc && (
            <p className="mt-2.5 border-t border-[color:var(--color-border-paper)] pt-2 text-xs text-[color:var(--color-ink-muted)]">
              {showSlotMessage
                ? 'Audio file can be dropped into public/assets/audio/ and linked in src/data/messages.js.'
                : placeholderHint}
            </p>
          )}
        </div>
      </div>
    )
  }

  const content = (
    <>
      {sender && (
        <span className="mb-1 block text-[11px] font-semibold tracking-wide text-[color:var(--color-ink-muted)] uppercase">
          {sender}
        </span>
      )}
      <p className="whitespace-pre-line break-words text-[15px] leading-relaxed text-deep-navy">
        {text}
      </p>

      {(timestamp || isInteractive) && (
        <div className="mt-1.5 flex items-center justify-between gap-3 text-[11px] text-[color:var(--color-ink-muted)]">
          {timestamp ? <span>{timestamp}</span> : <span />}
          {isInteractive && (
            <span className="inline-flex items-center gap-0.5 font-medium text-ocean-blue">
              <span>{expanded ? 'Hide note' : 'Little note'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  expanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </span>
          )}
        </div>
      )}

      <AnimatePresence initial={false}>
        {isInteractive && expanded && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="mt-2.5 border-t border-[color:var(--color-border-paper)] pt-2 font-hand text-lg leading-snug text-ocean-blue">
              {note}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )

  return (
    <div className={`flex w-full ${isRight ? 'justify-end' : 'justify-start'} ${className}`}>
      {isInteractive ? (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className={`max-w-[90%] cursor-pointer px-4 py-3 text-left shadow-[var(--shadow-paper)] transition-transform active:scale-[0.99] sm:max-w-[78%] ${bubbleClasses}`}
        >
          {content}
        </button>
      ) : (
        <div
          className={`max-w-[90%] px-4 py-3 text-left shadow-[var(--shadow-paper)] sm:max-w-[78%] ${bubbleClasses}`}
        >
          {content}
        </div>
      )}
    </div>
  )
}
