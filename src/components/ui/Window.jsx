import { Rnd } from 'react-rnd'
import { motion } from 'motion/react'
import { ArrowLeft, Minus, X } from '@phosphor-icons/react'
import { useOSStore } from '../../store/useOSStore'
import { MacAppIcon } from './MacAppIcon'
import { cn } from '../../lib/cn'

/**
 * Responsive OS Window:
 * - Desktop (>=1024px): draggable/resizable Rnd window bounded inside workspace
 * - Tablet (640-1023px): large centered Rnd window
 * - Mobile (<640px): full-screen launcher panel with back button (no dragging)
 */
export function Window({
  win,
  isMobile,
  isTablet,
  isFocused,
  children,
}) {
  const focusWindow = useOSStore((s) => s.focusWindow)
  const minimizeWindow = useOSStore((s) => s.minimizeWindow)
  const closeWindow = useOSStore((s) => s.closeWindow)
  const updateWindowRect = useOSStore((s) => s.updateWindowRect)

  if (!win.isOpen || win.isMinimized) return null

  const titleBar = (
    <div
      className={cn(
        'window-drag-handle flex items-center justify-between gap-2 px-3 py-2 border-b-2 border-[var(--ink)] select-none shrink-0',
        isFocused ? 'bg-[var(--pink-soft)]' : 'bg-[var(--paper-dark)]',
        !isMobile && 'cursor-grab active:cursor-grabbing'
      )}
    >
      <div className="flex items-center gap-2 min-w-0">
        {isMobile ? (
          <button
            type="button"
            onClick={() => closeWindow(win.id)}
            aria-label={`Back from ${win.title}`}
            className="inline-flex items-center gap-1 rounded-lg border-2 border-[var(--ink)] bg-[var(--paper-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--ink)] active:scale-95"
          >
            <ArrowLeft size={14} weight="bold" aria-hidden="true" />
            <span>Desktop</span>
          </button>
        ) : null}

        <MacAppIcon id={win.id} size={20} />

        <span
          className="truncate text-lg leading-none text-[var(--ink)] pt-0.5"
          style={{ fontFamily: 'var(--font-os)' }}
        >
          {win.title}
        </span>
      </div>

      {!isMobile ? (
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              minimizeWindow(win.id)
            }}
            aria-label={`Minimize ${win.title}`}
            className="flex size-7 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--paper-elevated)] text-[var(--ink)] hover:bg-[var(--mustard-soft)] transition-colors"
          >
            <Minus size={14} weight="bold" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              closeWindow(win.id)
            }}
            aria-label={`Close ${win.title}`}
            className="flex size-7 items-center justify-center rounded-md border-2 border-[var(--ink)] bg-[var(--paper-elevated)] text-[var(--ink)] hover:bg-[var(--pink)] transition-colors"
          >
            <X size={14} weight="bold" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  )

  if (isMobile) {
    return (
      <motion.section
        key={`mobile-${win.id}`}
        role="dialog"
        aria-label={win.title}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        style={{ zIndex: win.zIndex }}
        className="fixed inset-x-0 top-0 bottom-14 flex flex-col bg-[var(--paper)] border-b-2 border-[var(--ink)] overflow-hidden"
      >
        {titleBar}
        <div className="flex-1 min-h-0 overflow-y-auto scrapbook-scroll">{children}</div>
      </motion.section>
    )
  }

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800

  const tabletSize = {
    width: Math.min(vw - 48, 720),
    height: Math.min(vh - 96, 600),
  }
  const tabletPos = {
    x: Math.max(16, Math.round((vw - tabletSize.width) / 2)),
    y: Math.max(16, Math.round((vh - 56 - tabletSize.height) / 2)),
  }

  const size = isTablet ? tabletSize : win.size || win.defaultSize
  const position = isTablet ? tabletPos : win.position || win.defaultPosition

  return (
    <Rnd
      size={size}
      position={position}
      minWidth={win.minWidth || 340}
      minHeight={win.minHeight || 320}
      maxWidth={Math.max(420, vw - 24)}
      maxHeight={Math.max(360, vh - 76)}
      bounds="parent"
      dragHandleClassName="window-drag-handle"
      enableResizing={!isTablet}
      disableDragging={isTablet}
      onMouseDown={() => focusWindow(win.id)}
      onDragStop={(_, d) => updateWindowRect(win.id, { x: d.x, y: d.y }, size)}
      onResizeStop={(_, __, ref, ___, pos) =>
        updateWindowRect(
          win.id,
          pos,
          { width: ref.offsetWidth, height: ref.offsetHeight }
        )
      }
      style={{ zIndex: win.zIndex }}
      className="flex flex-col"
    >
      <motion.section
        role="dialog"
        aria-label={win.title}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        onMouseDown={() => focusWindow(win.id)}
        className={cn(
          'flex h-full w-full flex-col overflow-hidden rounded-[12px] border-2 border-[var(--ink)] bg-[var(--paper)]',
          isFocused ? 'shadow-[var(--shadow-lg)]' : 'shadow-[var(--shadow)]'
        )}
      >
        {titleBar}
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          {children}
        </div>
      </motion.section>
    </Rnd>
  )
}
