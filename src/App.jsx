import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { PageSheet, ScrollProgress, SecretGate } from './components'
import { CHAPTERS } from './data/chapters'
import {
  Beginning,
  ChatUniverse,
  Finale,
  Gallery,
  HisWorld,
  LoveLetter,
  MessagePage,
  OurMoments,
  Statistics,
  Welcome,
} from './sections'
import { ensureGsapScrollTrigger } from './utils/gsapConfig'
import { useSmoothScroll } from './utils/smoothScroll'

const STORY_CHAPTERS = CHAPTERS.slice(1) // Chapters 2–10 shown directly after login

function StoryUnlockedView({ prefersReducedMotion }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    const rafId = window.requestAnimationFrame(() => {
      ensureGsapScrollTrigger().ScrollTrigger.refresh()
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <ScrollProgress
        chapters={STORY_CHAPTERS}
        totalChapters={CHAPTERS.length}
        label="Story progress"
      />

      <main>
        <PageSheet overlap={false}>
          <Beginning />
        </PageSheet>

        <PageSheet>
          <Statistics />
        </PageSheet>

        <PageSheet>
          <ChatUniverse />
        </PageSheet>

        <PageSheet>
          <OurMoments />
        </PageSheet>

        <PageSheet>
          <HisWorld />
        </PageSheet>

        <PageSheet>
          <Gallery />
        </PageSheet>

        <PageSheet>
          <LoveLetter />
        </PageSheet>

        <PageSheet>
          <MessagePage />
        </PageSheet>
      </main>

      <PageSheet>
        <Finale />
      </PageSheet>
    </motion.div>
  )
}

export default function App() {
  const [gateStage, setGateStage] = useState('cover') // 'cover' | 'gate' | 'unlocked'
  const prefersReducedMotion = useReducedMotion()
  useSmoothScroll()

  const handleOpenStory = () => {
    window.scrollTo(0, 0)
    setGateStage('gate')
  }

  return (
    <div className="min-h-screen bg-cream text-deep-navy">
      <AnimatePresence mode="wait">
        {gateStage === 'cover' && (
          <main key="cover">
            <Welcome onOpenStory={handleOpenStory} />
          </main>
        )}

        {gateStage === 'gate' && (
          <main key="gate">
            <SecretGate
              onBack={() => setGateStage('cover')}
              onUnlock={() => setGateStage('unlocked')}
            />
          </main>
        )}

        {gateStage === 'unlocked' && (
          <StoryUnlockedView
            key="story"
            prefersReducedMotion={prefersReducedMotion}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
