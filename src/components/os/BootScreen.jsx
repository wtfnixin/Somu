import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { content } from '../../data/content'
import { useOSStore } from '../../store/useOSStore'
import { SparkleDoodle } from '../ui/Stickers'

/** Calm ~3.2s boot sequence with a quiet skip option. */
export function BootScreen() {
  const setPhase = useOSStore((s) => s.setPhase)
  const reducedMotion = useOSStore((s) => s.reducedMotion)
  const messages = content.bootMessages
  const [progress, setProgress] = useState(0)
  const [msgIndex, setMsgIndex] = useState(0)

  useEffect(() => {
    const duration = reducedMotion ? 1100 : 3200
    const start = performance.now()
    let rafId = 0

    const tick = (now) => {
      const elapsed = now - start
      const ratio = Math.min(1, elapsed / duration)
      setProgress(Math.round(ratio * 100))
      const idx = Math.min(messages.length - 1, Math.floor(ratio * messages.length))
      setMsgIndex(idx)

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setPhase('login'), 220)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [messages.length, reducedMotion, setPhase])

  return (
    <main className="wallpaper-blush paper-grain relative flex min-h-dvh w-full flex-col items-center justify-center p-6 text-center select-none">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="w-full max-w-sm rounded-xl border-2 border-[var(--ink)] bg-[var(--paper-elevated)] p-7 shadow-[var(--shadow-lg)]"
      >
        <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--pink-soft)]">
          <SparkleDoodle className="w-5 h-5" />
        </div>

        <h1
          className="text-3xl text-[var(--ink)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {content.recipient.name}&rsquo;s Desktop
        </h1>

        <p
          className="mt-2 min-h-6 text-base text-[var(--ink-muted)]"
          style={{ fontFamily: 'var(--font-stamp)' }}
          aria-live="polite"
        >
          {messages[msgIndex]}
        </p>

        <div
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Loading desktop"
          className="mt-5 h-4 w-full overflow-hidden rounded-full border-2 border-[var(--ink)] bg-[var(--paper-dark)]"
        >
          <div
            className="h-full origin-left bg-[var(--pink)] transition-transform duration-75"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-[var(--ink-muted)]">
          <span className="tabular-nums" style={{ fontFamily: 'var(--font-os)' }}>
            {progress}%
          </span>
          <button
            type="button"
            onClick={() => setPhase('login')}
            className="underline decoration-[var(--ink)]/40 underline-offset-4 hover:text-[var(--ink)]"
          >
            Skip
          </button>
        </div>
      </motion.div>
    </main>
  )
}
