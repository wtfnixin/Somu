import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  CalendarCheck,
  EnvelopeOpen,
  GearSix,
  Heart,
  Power,
  Star,
} from '@phosphor-icons/react'
import { content } from '../../data/content'
import { useOSStore } from '../../store/useOSStore'
import { DESKTOP_APPS } from './DesktopIcons'
import { MacAppIcon } from '../ui/MacAppIcon'

/** Start menu listing all 5 main apps + direct tab shortcuts + keepsake progress. */
export function StartMenu() {
  const isOpen = useOSStore((s) => s.startMenuOpen)
  const setStartMenuOpen = useOSStore((s) => s.setStartMenuOpen)
  const openWindow = useOSStore((s) => s.openWindow)
  const setPhase = useOSStore((s) => s.setPhase)
  const visitedApps = useOSStore((s) => s.visitedApps)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    const handlePointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        // Ignore clicks on the Start button itself (handled by its toggle)
        if (!e.target.closest('button[aria-haspopup="menu"]')) {
          setStartMenuOpen(false)
        }
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [isOpen, setStartMenuOpen])

  const quickShortcuts = [
    { label: 'Things I Appreciate', winId: 'scrapbook', tab: 'appreciation', icon: Heart },
    { label: 'Stars & Birthstone', winId: 'scrapbook', tab: 'stars', icon: Star },
    { label: 'Open When… Notes', winId: 'someday', tab: 'openwhen', icon: EnvelopeOpen },
    { label: 'Bucket List', winId: 'someday', tab: 'bucket', icon: CalendarCheck },
  ]

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          ref={menuRef}
          role="menu"
          aria-label="Desktop Start Menu"
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="no-print fixed bottom-16 left-3 z-[var(--z-start-menu)] w-72 max-w-[calc(100vw-24px)] overflow-hidden rounded-xl border-2 border-[var(--ink)] bg-[var(--paper-elevated)] shadow-[var(--shadow-lg)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b-2 border-[var(--ink)] bg-[var(--pink-soft)] px-4 py-2.5">
            <div>
              <p
                className="text-xl leading-none text-[var(--ink)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {content.recipient.name}&rsquo;s OS
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                {visitedApps.length} / {DESKTOP_APPS.length} keepsakes opened
              </p>
            </div>
            <span
              className="rounded-md border border-[var(--ink)]/40 bg-[var(--paper-elevated)] px-2 py-0.5 text-xs text-[var(--ink)]"
              style={{ fontFamily: 'var(--font-os)' }}
            >
              v{content.recipient.age}.0
            </span>
          </div>

          {/* 5 Primary Apps */}
          <div className="p-2">
            <p
              className="px-2 pb-1 text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
              style={{ fontFamily: 'var(--font-stamp)' }}
            >
              Desktop Apps
            </p>
            <div className="space-y-0.5">
              {DESKTOP_APPS.map((app) => (
                <button
                  key={app.id}
                  role="menuitem"
                  type="button"
                  onClick={() => openWindow(app.id)}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm text-[var(--ink)] hover:bg-[var(--paper-dark)] transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <MacAppIcon id={app.id} size={22} />
                    <span className="font-medium">{app.label}</span>
                  </span>
                  <span className="text-xs text-[var(--ink-muted)]">{app.subtitle}</span>
                </button>
              ))}
            </div>

            <div className="my-2 border-t border-[var(--ink)]/15" />

            <p
              className="px-2 pb-1 text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
              style={{ fontFamily: 'var(--font-stamp)' }}
            >
              Jump Straight To
            </p>
            <div className="grid grid-cols-2 gap-1">
              {quickShortcuts.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.label}
                    role="menuitem"
                    type="button"
                    onClick={() => openWindow(item.winId, item.tab)}
                    className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-xs text-[var(--ink)] hover:bg-[var(--paper-dark)] transition-colors"
                  >
                    <Icon size={14} weight="duotone" className="shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* System Actions & Footer */}
          <div className="border-t-2 border-[var(--ink)] bg-[var(--paper-dark)]/55 p-2 flex items-center justify-between gap-2">
            <button
              role="menuitem"
              type="button"
              onClick={() => openWindow('settings')}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--paper-elevated)] transition-colors"
            >
              <GearSix size={15} weight="duotone" aria-hidden="true" />
              <span>Settings</span>
            </button>

            <button
              role="menuitem"
              type="button"
              onClick={() => setPhase('shutdown')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--ink)]/50 bg-[var(--pink-soft)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--pink)] transition-colors"
            >
              <Power size={15} weight="duotone" aria-hidden="true" />
              <span>Shut Down</span>
            </button>
          </div>

          <div className="border-t border-[var(--ink)]/15 bg-[var(--paper-dark)] px-3 py-1.5 text-center text-xs text-[var(--ink-muted)]">
            Made for you by {content.sender.name}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
