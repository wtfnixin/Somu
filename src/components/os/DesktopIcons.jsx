import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useOSStore } from '../../store/useOSStore'
import { MacAppIcon } from '../ui/MacAppIcon'
import { cn } from '../../lib/cn'

/**
 * Strictly 5 curated desktop icons styled as warm Mac squircle app icons.
 */
export const DESKTOP_APPS = [
  {
    id: 'welcome',
    label: 'Welcome.txt',
    subtitle: 'Start here',
    cardTint: 'bg-[var(--paper-elevated)]',
  },
  {
    id: 'letter',
    label: 'Letter.doc',
    subtitle: 'For you',
    cardTint: 'bg-[var(--pink-soft)]',
  },
  {
    id: 'scrapbook',
    label: 'Scrapbook',
    subtitle: 'Photos & notes',
    cardTint: 'bg-[var(--sage-soft)]',
  },
  {
    id: 'mixtape',
    label: 'Mixtape.app',
    subtitle: 'Our songs',
    cardTint: 'bg-[var(--mustard-soft)]',
  },
  {
    id: 'someday',
    label: 'Someday.app',
    subtitle: 'Notes & plans',
    cardTint: 'bg-[var(--pink-soft)]',
  },
]

export function DesktopIcons({ isMobile }) {
  const openWindow = useOSStore((s) => s.openWindow)
  const visitedApps = useOSStore((s) => s.visitedApps)
  const [selectedId, setSelectedId] = useState(null)
  const lastPointerTypeRef = useRef('mouse')

  const handleActivate = (appId) => {
    if (
      isMobile ||
      lastPointerTypeRef.current === 'touch' ||
      lastPointerTypeRef.current === 'pen'
    ) {
      openWindow(appId)
      return
    }
    setSelectedId(appId)
  }

  if (isMobile) {
    return (
      <section aria-label="Birthday keepsakes" className="px-5 pt-6 pb-20">
        <div className="mb-5 text-center">
          <p
            className="text-xs uppercase tracking-widest text-[var(--ink-muted)]"
            style={{ fontFamily: 'var(--font-stamp)' }}
          >
            Tap any keepsake to open
          </p>
        </div>
        <div className="mx-auto grid max-w-sm grid-cols-2 gap-4">
          {DESKTOP_APPS.map((app, index) => {
            const visited = visitedApps.includes(app.id)
            return (
              <motion.button
                key={app.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.25 }}
                onClick={() => openWindow(app.id)}
                className={cn(
                  'relative flex flex-col items-center justify-center rounded-2xl border-2 border-[var(--ink)] p-4 text-center shadow-[var(--shadow)] active:scale-[0.98]',
                  app.cardTint,
                  index === DESKTOP_APPS.length - 1 && 'col-span-2 max-w-[190px] w-full mx-auto'
                )}
              >
                <MacAppIcon id={app.id} size={52} />
                <span
                  className="mt-2.5 text-xl leading-none text-[var(--ink)]"
                  style={{ fontFamily: 'var(--font-hand)' }}
                >
                  {app.label}
                </span>
                <span className="mt-0.5 text-xs text-[var(--ink-muted)]">{app.subtitle}</span>
                {visited ? (
                  <span
                    className="mt-1.5 rounded-full border border-[var(--ink)]/40 bg-[var(--paper-elevated)] px-2 py-0.5 text-[10px] text-[var(--ink-muted)]"
                    style={{ fontFamily: 'var(--font-stamp)' }}
                  >
                    Opened
                  </span>
                ) : null}
              </motion.button>
            )
          })}
        </div>
      </section>
    )
  }

  return (
    <nav
      aria-label="Desktop shortcuts"
      className="relative z-[var(--z-desktop-icons)] flex flex-col items-start gap-2.5 p-5 w-fit"
    >
      {DESKTOP_APPS.map((app, index) => {
        const isSelected = selectedId === app.id
        return (
          <motion.button
            key={app.id}
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.26, ease: 'easeOut' }}
            onPointerDown={(e) => {
              lastPointerTypeRef.current = e.pointerType || 'mouse'
            }}
            onClick={() => handleActivate(app.id)}
            onDoubleClick={() => openWindow(app.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                openWindow(app.id)
              }
            }}
            title="Double-click to open (or press Enter)"
            className={cn(
              'group flex w-28 flex-col items-center rounded-2xl px-2 py-2 text-center',
              'transition-transform duration-150 ease-out hover:-translate-y-[3px] active:scale-[0.97]',
              isSelected
                ? 'bg-[var(--paper-elevated)]/65 ring-2 ring-[var(--ink)]/50'
                : 'hover:bg-[var(--paper-elevated)]/35'
            )}
          >
            <span className="transition-transform duration-150 ease-out group-hover:scale-105">
              <MacAppIcon id={app.id} size={60} />
            </span>
            <span
              className={cn(
                'mt-1.5 rounded-md px-2 py-0.5 text-[17px] leading-tight transition-colors',
                isSelected
                  ? 'bg-[var(--pink)] text-[var(--ink)]'
                  : 'bg-[var(--paper)]/80 text-[var(--ink)]'
              )}
              style={{ fontFamily: 'var(--font-hand)' }}
            >
              {app.label}
            </span>
          </motion.button>
        )
      })}
      <p
        className="mt-1 pl-2 text-xs text-[var(--ink-muted)] opacity-80 select-none"
        style={{ fontFamily: 'var(--font-stamp)' }}
      >
        Double-click to open
      </p>
    </nav>
  )
}
