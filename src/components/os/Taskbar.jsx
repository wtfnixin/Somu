import { useEffect, useState } from 'react'
import {
  GearSix,
  Lamp,
  SpeakerHigh,
  SpeakerSlash,
  Sparkle,
  Sun,
} from '@phosphor-icons/react'
import { useOSStore } from '../../store/useOSStore'
import { MacAppIcon } from '../ui/MacAppIcon'
import { cn } from '../../lib/cn'

export function Taskbar({ isMobile }) {
  const windows = useOSStore((s) => s.windows)
  const focusedWindowId = useOSStore((s) => s.focusedWindowId)
  const focusWindow = useOSStore((s) => s.focusWindow)
  const minimizeWindow = useOSStore((s) => s.minimizeWindow)
  const openWindow = useOSStore((s) => s.openWindow)
  const startMenuOpen = useOSStore((s) => s.startMenuOpen)
  const toggleStartMenu = useOSStore((s) => s.toggleStartMenu)
  const isAmbientPlaying = useOSStore((s) => s.isAmbientPlaying)
  const mixtapePlaying = useOSStore((s) => s.mixtape.isPlaying)
  const toggleAmbient = useOSStore((s) => s.toggleAmbient)
  const themeMode = useOSStore((s) => s.themeMode)
  const toggleThemeMode = useOSStore((s) => s.toggleThemeMode)

  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(timer)
  }, [])

  const openWindows = Object.values(windows).filter((w) => w.isOpen)

  const timeStr = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
  const dateStr = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })

  const isAnyAudioPlaying = isAmbientPlaying || mixtapePlaying

  return (
    <footer
      className="no-print fixed inset-x-0 bottom-0 z-[var(--z-taskbar)] flex h-14 items-center justify-between gap-2 border-t-2 border-[var(--ink)] bg-[var(--paper-elevated)] px-3 shadow-[0_-2px_0_rgba(74,58,51,0.08)]"
    >
      {/* Left: Start button + open window pills */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <button
          type="button"
          onClick={toggleStartMenu}
          aria-expanded={startMenuOpen}
          aria-haspopup="menu"
          className={cn(
            'inline-flex shrink-0 items-center gap-1.5 rounded-xl border-2 border-[var(--ink)] px-3 py-1.5 text-base shadow-[var(--shadow-sm)] transition-colors',
            startMenuOpen ? 'bg-[var(--pink)]' : 'bg-[var(--pink-soft)] hover:bg-[var(--pink)]'
          )}
          style={{ fontFamily: 'var(--font-os)' }}
        >
          <Sparkle size={17} weight="duotone" aria-hidden="true" />
          <span>Start</span>
        </button>

        {!isMobile ? (
          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
            {openWindows.map((win) => {
              const active = focusedWindowId === win.id && !win.isMinimized
              return (
                <button
                  key={win.id}
                  type="button"
                  onClick={() => {
                    if (active) {
                      minimizeWindow(win.id)
                    } else {
                      focusWindow(win.id)
                    }
                  }}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--ink)] px-2.5 py-1 text-sm whitespace-nowrap transition-colors',
                    active
                      ? 'bg-[var(--mustard-soft)] font-medium shadow-[var(--shadow-sm)]'
                      : 'bg-[var(--paper)] opacity-85 hover:opacity-100'
                  )}
                >
                  <MacAppIcon id={win.id} size={18} />
                  <span style={{ fontFamily: 'var(--font-os)' }} className="text-base leading-none">
                    {win.title}
                  </span>
                </button>
              )
            })}
          </div>
        ) : null}
      </div>

      {/* Right: Desk Lamp mode, Ambient Music toggle, Settings, Clock */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={toggleThemeMode}
          aria-label={themeMode === 'lamp' ? 'Switch to daylight paper mode' : 'Switch to warm desk lamp mode'}
          aria-pressed={themeMode === 'lamp'}
          title={themeMode === 'lamp' ? 'Daylight Paper' : 'Evening Desk Lamp'}
          className={cn(
            'flex size-9 items-center justify-center rounded-lg border-2 border-[var(--ink)] transition-colors',
            themeMode === 'lamp'
              ? 'bg-[var(--mustard)] text-[var(--ink)]'
              : 'bg-[var(--paper)] hover:bg-[var(--paper-dark)]'
          )}
        >
          {themeMode === 'lamp' ? (
            <Sun size={18} weight="duotone" aria-hidden="true" />
          ) : (
            <Lamp size={18} weight="duotone" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={toggleAmbient}
          aria-label={isAmbientPlaying ? 'Pause background music' : 'Play background music'}
          aria-pressed={isAmbientPlaying}
          title={isAmbientPlaying ? 'Pause ambient music' : 'Play ambient music'}
          className={cn(
            'inline-flex h-9 items-center gap-1.5 rounded-lg border-2 border-[var(--ink)] px-2.5 text-sm transition-colors',
            isAnyAudioPlaying
              ? 'bg-[var(--sage-soft)] text-[var(--ink)]'
              : 'bg-[var(--paper)] text-[var(--ink-muted)] hover:bg-[var(--paper-dark)]'
          )}
        >
          {isAnyAudioPlaying ? (
            <SpeakerHigh size={17} weight="duotone" aria-hidden="true" />
          ) : (
            <SpeakerSlash size={17} weight="duotone" aria-hidden="true" />
          )}
          <span className="hidden sm:inline" style={{ fontFamily: 'var(--font-os)' }}>
            {mixtapePlaying ? 'Mixtape' : isAmbientPlaying ? 'Music On' : 'Muted'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => openWindow('settings')}
          aria-label="Open Settings"
          title="Settings"
          className="flex size-9 items-center justify-center rounded-lg border-2 border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--paper-dark)] transition-colors"
        >
          <GearSix size={18} weight="duotone" aria-hidden="true" />
        </button>

        <div
          className="hidden xs:flex sm:flex flex-col items-end justify-center rounded-lg border border-[var(--ink)]/30 bg-[var(--paper)] px-2.5 py-1 leading-none tabular-nums"
          style={{ fontFamily: 'var(--font-os)' }}
        >
          <span className="text-base text-[var(--ink)]">{timeStr}</span>
          <span className="text-xs text-[var(--ink-muted)]">{dateStr}</span>
        </div>
      </div>
    </footer>
  )
}
