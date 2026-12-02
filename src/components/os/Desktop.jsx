import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from '@phosphor-icons/react'
import { content } from '../../data/content'
import { useOSStore } from '../../store/useOSStore'
import { DesktopIcons } from './DesktopIcons'
import { Taskbar } from './Taskbar'
import { StartMenu } from './StartMenu'
import { ToastNotification } from './ToastNotification'
import { Window } from '../ui/Window'
import { StickyNote } from '../ui/StickyNote'
import { LeafDoodle, SparkleDoodle, StarDoodle } from '../ui/Stickers'
import { cn } from '../../lib/cn'

const WelcomeApp = lazy(() => import('../../apps/WelcomeApp').then((m) => ({ default: m.WelcomeApp })))
const LetterApp = lazy(() => import('../../apps/LetterApp').then((m) => ({ default: m.LetterApp })))
const ScrapbookApp = lazy(() => import('../../apps/ScrapbookApp').then((m) => ({ default: m.ScrapbookApp })))
const MixtapeApp = lazy(() => import('../../apps/MixtapeApp').then((m) => ({ default: m.MixtapeApp })))
const SomedayApp = lazy(() => import('../../apps/SomedayApp').then((m) => ({ default: m.SomedayApp })))
const SettingsApp = lazy(() => import('../../apps/SettingsApp').then((m) => ({ default: m.SettingsApp })))

function useViewportSize() {
  const [width, setWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  )

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return {
    isMobile: width < 640,
    isTablet: width >= 640 && width < 1024,
  }
}

export function Desktop() {
  const windows = useOSStore((s) => s.windows)
  const focusedWindowId = useOSStore((s) => s.focusedWindowId)
  const closeFocusedWindow = useOSStore((s) => s.closeFocusedWindow)
  const wallpaper = useOSStore((s) => s.wallpaper)
  const easterEggOpen = useOSStore((s) => s.easterEggOpen)
  const toggleEasterEgg = useOSStore((s) => s.toggleEasterEgg)

  const { isMobile, isTablet } = useViewportSize()

  // Keyboard Escape closes the currently focused window (or Start menu / Easter egg)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeFocusedWindow()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [closeFocusedWindow])

  const activeWallpaperObj =
    content.wallpapers.find((w) => w.id === wallpaper) || content.wallpapers[0]

  const renderWindowContent = (win) => {
    let appNode = null
    switch (win.id) {
      case 'welcome':
        appNode = <WelcomeApp />
        break
      case 'letter':
        appNode = <LetterApp />
        break
      case 'scrapbook':
        appNode = <ScrapbookApp activeTab={win.activeTab} />
        break
      case 'mixtape':
        appNode = <MixtapeApp />
        break
      case 'someday':
        appNode = <SomedayApp activeTab={win.activeTab} />
        break
      case 'settings':
        appNode = <SettingsApp />
        break
      default:
        return null
    }

    return (
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center p-6 text-sm text-[var(--ink-muted)]">
            Opening {win.title}…
          </div>
        }
      >
        {appNode}
      </Suspense>
    )
  }

  return (
    <div
      className={cn(
        'paper-grain relative h-dvh w-full overflow-hidden select-none',
        wallpaper !== 'photo' && activeWallpaperObj.className
      )}
    >
      {/* Optional custom photo wallpaper */}
      {wallpaper === 'photo' ? (
        <div className="pointer-events-none absolute inset-0 z-[var(--z-wallpaper)]">
          <img
            src={content.photoWallpaperUrl}
            alt=""
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-[var(--paper)]/35" />
        </div>
      ) : null}

      {/* Sparse low-opacity background doodles */}
      <div className="pointer-events-none absolute inset-0 z-[var(--z-doodles)] overflow-hidden">
        <div className="absolute top-12 right-1/4 opacity-35 animate-sticker-float">
          <LeafDoodle className="w-10 h-10" />
        </div>
        <div className="hidden md:block absolute bottom-28 left-1/3 opacity-30 animate-sticker-float">
          <SparkleDoodle className="w-7 h-7" />
        </div>
      </div>

      {/* Subtle pinned desktop sticky note (desktop >=1024px, clear of top-right toast area) */}
      {!isMobile ? (
        <aside
          aria-label="Pinned birthday note"
          className="no-print pointer-events-none absolute top-28 right-6 z-[var(--z-pinned-note)] hidden lg:block w-56"
        >
          <StickyNote tone="mustard" tapeTone="pink" tilt={1.8}>
            <p
              className="text-[10px] uppercase tracking-widest text-[var(--ink-muted)]"
              style={{ fontFamily: 'var(--font-stamp)' }}
            >
              {content.pinnedDesktopNote.label}
            </p>
            <p
              className="mt-1 text-xl leading-snug text-[var(--ink)]"
              style={{ fontFamily: 'var(--font-hand)' }}
            >
              {content.pinnedDesktopNote.line}
            </p>
          </StickyNote>
        </aside>
      ) : null}

      {/* Quiet Easter egg star sticker in bottom-right above taskbar */}
      <button
        type="button"
        onClick={toggleEasterEgg}
        aria-label="Inspect tiny star sticker"
        title="A tiny stray star"
        className="no-print fixed right-5 bottom-20 z-[var(--z-pinned-note)] rounded-full p-1.5 opacity-60 hover:opacity-100 hover:scale-110 transition-all"
      >
        <StarDoodle className="w-7 h-7" />
      </button>

      <AnimatePresence>
        {easterEggOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="no-print fixed right-6 bottom-32 z-[var(--z-toast)] w-64"
          >
            <StickyNote tone="pink" tapeTone="sage" tilt={-1.5}>
              <div className="flex items-start justify-between gap-2">
                <p
                  className="text-xs uppercase tracking-wider text-[var(--ink-muted)]"
                  style={{ fontFamily: 'var(--font-stamp)' }}
                >
                  {content.easterEgg.title}
                </p>
                <button
                  type="button"
                  onClick={toggleEasterEgg}
                  aria-label="Close tiny note"
                  className="text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <X size={14} weight="bold" aria-hidden="true" />
                </button>
              </div>
              <p
                className="mt-1 text-xl leading-snug text-[var(--ink)]"
                style={{ fontFamily: 'var(--font-hand)' }}
              >
                {content.easterEgg.message}
              </p>
            </StickyNote>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Main Desktop Workspace */}
      <main className="relative z-[var(--z-desktop-icons)] h-[calc(100dvh-56px)] w-full overflow-x-hidden overflow-y-auto sm:overflow-hidden">
        <DesktopIcons isMobile={isMobile} />

        <AnimatePresence>
          {Object.values(windows).map((win) =>
            win.isOpen && !win.isMinimized ? (
              <Window
                key={win.id}
                win={win}
                isMobile={isMobile}
                isTablet={isTablet}
                isFocused={focusedWindowId === win.id}
              >
                {renderWindowContent(win)}
              </Window>
            ) : null
          )}
        </AnimatePresence>
      </main>

      <ToastNotification />
      <StartMenu />
      <Taskbar isMobile={isMobile} />
    </div>
  )
}
