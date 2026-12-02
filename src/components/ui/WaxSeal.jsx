import { motion } from 'motion/react'
import { EnvelopeOpen } from '@phosphor-icons/react'

/**
 * Tactile folded envelope with a clickable dusty-pink wax seal for Letter.doc.
 */
export function WaxSealEnvelope({ recipientName, initial = 'S', onUnseal }) {
  return (
    <div className="flex flex-col items-center justify-center py-6 px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative w-full max-w-md rounded-xl border-2 border-[var(--ink)] bg-[var(--paper-elevated)] shadow-[var(--shadow-lg)] overflow-hidden"
      >
        {/* Top envelope flap geometric SVG */}
        <svg
          viewBox="0 0 400 130"
          className="w-full block border-b border-[var(--ink)]/15"
          aria-hidden="true"
        >
          <rect width="400" height="130" fill="var(--paper-dark)" opacity="0.55" />
          <path
            d="M0 0 L200 108 L400 0"
            fill="var(--paper-elevated)"
            stroke="var(--ink)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M0 130 L145 64 M400 130 L255 64"
            stroke="var(--ink)"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
        </svg>

        {/* Wax seal button overlapping the flap point */}
        <div className="-mt-11 flex justify-center relative z-10">
          <button
            type="button"
            onClick={onUnseal}
            aria-label={`Break wax seal and read letter for ${recipientName}`}
            className="group relative flex items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-[var(--ink)] transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <svg width="78" height="78" viewBox="0 0 80 80" aria-hidden="true">
              <path
                d="M40 6 C49 5, 58 10, 64 16 C71 22, 74 32, 73 41 C74 51, 69 60, 62 66 C54 73, 45 75, 36 73 C26 74, 17 69, 12 61 C6 53, 5 43, 8 34 C7 24, 12 16, 20 11 C27 6, 34 7, 40 6 Z"
                fill="var(--pink)"
                stroke="var(--ink)"
                strokeWidth="2.5"
              />
              <circle
                cx="40"
                cy="40"
                r="24"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="1.5"
                strokeOpacity="0.55"
              />
              <circle
                cx="40"
                cy="40"
                r="20"
                fill="var(--pink-soft)"
                fillOpacity="0.35"
              />
            </svg>
            <span
              className="absolute inset-0 flex items-center justify-center text-3xl text-[var(--ink)] select-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {initial}
            </span>
          </button>
        </div>

        <div className="px-6 pt-3 pb-7">
          <p
            className="text-xs uppercase tracking-widest text-[var(--ink-muted)]"
            style={{ fontFamily: 'var(--font-stamp)' }}
          >
            Personal Mail
          </p>
          <h2
            className="mt-1 text-3xl text-[var(--ink)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            For {recipientName}
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            A quiet letter written just for your birthday.
          </p>
          <button
            type="button"
            onClick={onUnseal}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-[var(--ink)] bg-[var(--pink)] px-5 py-2 text-sm font-medium text-[var(--ink)] shadow-[var(--shadow-sm)] transition-all duration-150 hover:bg-[var(--pink-soft)] active:translate-y-[1px]"
          >
            <EnvelopeOpen size={18} weight="duotone" aria-hidden="true" />
            <span>Break the seal to open</span>
          </button>
        </div>
      </motion.div>
    </div>
  )
}
