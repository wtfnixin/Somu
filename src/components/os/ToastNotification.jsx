import { useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Sparkle, X } from '@phosphor-icons/react'
import { useOSStore } from '../../store/useOSStore'

/** Top-right gentle notification toast, auto-dismisses after 4s. */
export function ToastNotification() {
  const toast = useOSStore((s) => s.toast)
  const dismissToast = useOSStore((s) => s.dismissToast)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => dismissToast(), 4000)
    return () => clearTimeout(timer)
  }, [toast, dismissToast])

  return (
    <AnimatePresence>
      {toast ? (
        <motion.div
          key={toast.id}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="no-print fixed top-4 right-4 z-[var(--z-toast)] flex max-w-xs items-start gap-3 rounded-xl border-2 border-[var(--ink)] bg-[var(--paper-elevated)] p-3.5 shadow-[var(--shadow)]"
        >
          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--ink)] bg-[var(--pink-soft)]">
            <Sparkle size={15} weight="duotone" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[var(--ink)]">{toast.message}</p>
            {toast.subtext ? (
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{toast.subtext}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="rounded p-0.5 text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <X size={14} weight="bold" aria-hidden="true" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
