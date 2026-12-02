import { motion } from 'motion/react'
import { DoorOpen } from '@phosphor-icons/react'
import { content } from '../../data/content'
import { formatOrdinal } from '../../lib/dates'
import { useOSStore } from '../../store/useOSStore'
import { Button } from '../ui/Button'
import { Tape } from '../ui/Tape'
import { FlowerDoodle, LeafDoodle } from '../ui/Stickers'

/**
 * Calm login screen. Clicking "Open Desktop" provides the user gesture
 * required before starting background audio.
 */
export function LoginScreen() {
  const setPhase = useOSStore((s) => s.setPhase)
  const startSessionAudio = useOSStore((s) => s.startSessionAudio)
  const openWindow = useOSStore((s) => s.openWindow)
  const showToast = useOSStore((s) => s.showToast)

  const handleOpen = () => {
    startSessionAudio()
    setPhase('desktop')
    setTimeout(() => {
      openWindow('welcome')
      showToast(
        `Happy ${formatOrdinal(content.recipient.age)} Birthday, ${content.recipient.name}`,
        'Made a quiet space for you to explore.'
      )
    }, 1150)
  }

  return (
    <main className="wallpaper-blush paper-grain relative flex min-h-dvh w-full items-center justify-center p-6 overflow-hidden">
      <div className="pointer-events-none absolute top-10 left-10 opacity-65 animate-sticker-float">
        <LeafDoodle className="w-10 h-10" />
      </div>
      <div className="pointer-events-none absolute bottom-12 right-12 opacity-65 animate-sticker-float">
        <FlowerDoodle className="w-9 h-9" />
      </div>

      <motion.section
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="relative w-full max-w-md rounded-2xl border-2 border-[var(--ink)] bg-[var(--paper-elevated)] px-7 pt-9 pb-8 text-center shadow-[var(--shadow-lg)]"
      >
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Tape tone="sage" angle={-2} className="w-20 h-5" />
        </div>

        <div className="mx-auto mb-4 size-24 overflow-hidden rounded-full border-2 border-[var(--ink)] bg-[var(--paper-dark)] shadow-[var(--shadow-sm)]">
          <img
            src={content.recipient.avatar}
            alt={`${content.recipient.name}'s profile keepsake`}
            className="h-full w-full object-cover"
          />
        </div>

        <p
          className="text-xs uppercase tracking-widest text-[var(--ink-muted)]"
          style={{ fontFamily: 'var(--font-stamp)' }}
        >
          {content.recipient.birthday} · Age {content.recipient.age}
        </p>

        <h1
          className="mt-2 text-5xl text-[var(--ink)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {content.recipient.name}
        </h1>

        <p
          className="mt-1 text-2xl text-[var(--ink)]"
          style={{ fontFamily: 'var(--font-hand)' }}
        >
          {content.login.greeting}
        </p>

        <p className="mt-2 text-sm text-[var(--ink-muted)] leading-relaxed max-w-xs mx-auto text-pretty">
          {content.login.subtitle}
        </p>

        <div className="mt-6 flex flex-col items-center gap-2.5">
          <Button
            variant="primary"
            size="lg"
            onClick={handleOpen}
            className="w-full max-w-[230px]"
          >
            <DoorOpen size={20} weight="duotone" aria-hidden="true" />
            <span>{content.login.buttonLabel}</span>
          </Button>
          <span className="text-xs text-[var(--ink-muted)]">
            Soft music plays gently once opened (adjustable in bottom bar).
          </span>
        </div>
      </motion.section>
    </main>
  )
}
