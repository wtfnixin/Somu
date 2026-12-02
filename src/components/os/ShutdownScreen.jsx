import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import confetti from 'canvas-confetti'
import { ArrowCounterClockwise } from '@phosphor-icons/react'
import { content } from '../../data/content'
import { useOSStore } from '../../store/useOSStore'
import { Button } from '../ui/Button'
import { FlowerDoodle, SparkleDoodle } from '../ui/Stickers'

/**
 * Closing screen with a single gentle confetti burst on arrival.
 * Confetti appears nowhere else in the app.
 */
export function ShutdownScreen() {
  const setPhase = useOSStore((s) => s.setPhase)
  const reducedMotion = useOSStore((s) => s.reducedMotion)
  const firedRef = useRef(false)

  useEffect(() => {
    if (firedRef.current || reducedMotion) return
    firedRef.current = true
    confetti({
      particleCount: 48,
      spread: 72,
      origin: { y: 0.62 },
      colors: ['#E3B1B8', '#A9BBA0', '#DDB35C', '#F7F0E1'],
      scalar: 0.9,
      disableForReducedMotion: true,
    })
  }, [reducedMotion])

  return (
    <main className="wallpaper-blush paper-grain relative flex min-h-dvh w-full flex-col items-center justify-center p-6 text-center">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative w-full max-w-md rounded-2xl border-2 border-[var(--ink)] bg-[var(--paper-elevated)] px-7 py-9 shadow-[var(--shadow-lg)]"
      >
        <div className="mx-auto mb-4 flex items-center justify-center gap-2">
          <SparkleDoodle className="w-6 h-6" />
          <FlowerDoodle className="w-7 h-7" />
          <SparkleDoodle className="w-6 h-6" />
        </div>

        <h1
          className="text-4xl sm:text-5xl text-[var(--ink)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {content.shutdown.line}
        </h1>

        <p className="mt-3 text-base text-[var(--ink-muted)] leading-relaxed text-pretty">
          {content.shutdown.subtext}
        </p>

        <p
          className="mt-5 text-2xl text-[var(--ink)]"
          style={{ fontFamily: 'var(--font-hand)' }}
        >
          — {content.sender.signature}
        </p>

        <div className="mt-7">
          <Button variant="secondary" size="md" onClick={() => setPhase('desktop')}>
            <ArrowCounterClockwise size={17} weight="duotone" aria-hidden="true" />
            <span>Back to Desktop</span>
          </Button>
        </div>
      </motion.section>
    </main>
  )
}
