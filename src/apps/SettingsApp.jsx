import { Lamp, SpeakerHigh, Sparkle, Sun } from '@phosphor-icons/react'
import { content } from '../data/content'
import { useOSStore } from '../store/useOSStore'
import { PaperCard } from '../components/ui/PaperCard'
import { cn } from '../lib/cn'

export function SettingsApp() {
  const wallpaper = useOSStore((s) => s.wallpaper)
  const setWallpaper = useOSStore((s) => s.setWallpaper)
  const volume = useOSStore((s) => s.volume)
  const setVolume = useOSStore((s) => s.setVolume)
  const themeMode = useOSStore((s) => s.themeMode)
  const toggleThemeMode = useOSStore((s) => s.toggleThemeMode)
  const reducedMotion = useOSStore((s) => s.reducedMotion)
  const setReducedMotion = useOSStore((s) => s.setReducedMotion)

  return (
    <div className="flex-1 min-h-0 overflow-y-auto scrapbook-scroll p-5 space-y-4">
      <PaperCard surface="cream" className="space-y-3">
        <h2
          className="text-xs uppercase tracking-widest text-[var(--ink-muted)]"
          style={{ fontFamily: 'var(--font-stamp)' }}
        >
          Desktop Wallpaper
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {content.wallpapers.map((wp) => {
            const active = wallpaper === wp.id
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => setWallpaper(wp.id)}
                aria-pressed={active}
                className={cn(
                  'flex flex-col items-start gap-1.5 rounded-xl border-2 border-[var(--ink)] p-2.5 text-left transition-colors',
                  active
                    ? 'bg-[var(--pink-soft)] shadow-[var(--shadow-sm)]'
                    : 'bg-[var(--paper)] hover:bg-[var(--paper-dark)]/50'
                )}
              >
                <span
                  className={cn(
                    'h-8 w-full rounded-md border border-[var(--ink)]/50 overflow-hidden',
                    wp.id !== 'photo' && wp.className
                  )}
                >
                  {wp.id === 'photo' ? (
                    <img
                      src={content.photoWallpaperUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </span>
                <span className="text-xs font-medium text-[var(--ink)]">{wp.label}</span>
              </button>
            )
          })}
        </div>
      </PaperCard>

      <PaperCard surface="cream" className="space-y-3">
        <div className="flex items-center justify-between">
          <label
            htmlFor="volume-slider"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)]"
          >
            <SpeakerHigh size={18} weight="duotone" aria-hidden="true" />
            <span>Music & Voice Volume</span>
          </label>
          <span
            className="text-base tabular-nums text-[var(--ink-muted)]"
            style={{ fontFamily: 'var(--font-os)' }}
          >
            {Math.round(volume * 100)}%
          </span>
        </div>
        <input
          id="volume-slider"
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="h-2 w-full accent-[var(--ink)] cursor-pointer"
        />
      </PaperCard>

      <PaperCard surface="cream" className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {themeMode === 'lamp' ? (
              <Sun size={20} weight="duotone" aria-hidden="true" />
            ) : (
              <Lamp size={20} weight="duotone" aria-hidden="true" />
            )}
            <div>
              <p className="text-sm font-medium text-[var(--ink)]">Evening Desk Lamp</p>
              <p className="text-xs text-[var(--ink-muted)]">
                Warm, softer light for late-night reading
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={themeMode === 'lamp'}
            onClick={toggleThemeMode}
            className={cn(
              'rounded-full border-2 border-[var(--ink)] px-3 py-1 text-xs font-medium transition-colors',
              themeMode === 'lamp' ? 'bg-[var(--mustard)]' : 'bg-[var(--paper-dark)]'
            )}
          >
            {themeMode === 'lamp' ? 'On' : 'Off'}
          </button>
        </div>

        <div className="border-t border-[var(--ink)]/15 pt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Sparkle size={20} weight="duotone" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-[var(--ink)]">Reduced Motion</p>
              <p className="text-xs text-[var(--ink-muted)]">
                Softens window springs and pauses floating stickers
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={reducedMotion}
            onClick={() => setReducedMotion(!reducedMotion)}
            className={cn(
              'rounded-full border-2 border-[var(--ink)] px-3 py-1 text-xs font-medium transition-colors',
              reducedMotion ? 'bg-[var(--sage)]' : 'bg-[var(--paper-dark)]'
            )}
          >
            {reducedMotion ? 'On' : 'Off'}
          </button>
        </div>
      </PaperCard>
    </div>
  )
}
