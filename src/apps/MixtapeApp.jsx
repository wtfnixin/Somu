import { useEffect } from 'react'
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  VinylRecord,
} from '@phosphor-icons/react'
import { content } from '../data/content'
import { useOSStore } from '../store/useOSStore'
import { formatSeconds } from '../lib/dates'
import { PaperCard } from '../components/ui/PaperCard'
import { cn } from '../lib/cn'

export function MixtapeApp() {
  const mixtape = useOSStore((s) => s.mixtape)
  const playMixtapeTrack = useOSStore((s) => s.playMixtapeTrack)
  const toggleMixtapePlay = useOSStore((s) => s.toggleMixtapePlay)
  const seekMixtape = useOSStore((s) => s.seekMixtape)
  const syncMixtapeProgress = useOSStore((s) => s.syncMixtapeProgress)

  const songs = content.songs
  const currentSong = songs[mixtape.trackIndex] || songs[0]

  useEffect(() => {
    if (!mixtape.isPlaying) return
    const interval = setInterval(() => syncMixtapeProgress(), 250)
    return () => clearInterval(interval)
  }, [mixtape.isPlaying, syncMixtapeProgress])

  const handlePrev = () => {
    const prevIdx = (mixtape.trackIndex - 1 + songs.length) % songs.length
    playMixtapeTrack(prevIdx)
  }

  const handleNext = () => {
    const nextIdx = (mixtape.trackIndex + 1) % songs.length
    playMixtapeTrack(nextIdx)
  }

  const duration = mixtape.duration || 10
  const seek = Math.min(mixtape.seek || 0, duration)

  return (
    <div className="flex-1 min-h-0 overflow-y-auto scrapbook-scroll p-4 sm:p-5 space-y-4">
      {/* Cassette / Vinyl Player Deck */}
      <PaperCard surface="blush" className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Spinning Vinyl Visual */}
          <div className="relative flex size-24 shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[#352B27] shadow-[var(--shadow-sm)]">
            <div
              className={cn(
                'flex size-20 items-center justify-center rounded-full border border-white/15',
                mixtape.isPlaying && 'animate-vinyl-spin'
              )}
            >
              <div className="flex size-10 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--pink)]">
                <span className="size-2.5 rounded-full bg-[var(--ink)]" />
              </div>
            </div>
          </div>

          {/* Active Song Info & Liner Note */}
          <div className="min-w-0 flex-1 text-center sm:text-left">
            <p
              className="text-[11px] uppercase tracking-widest text-[var(--ink-muted)]"
              style={{ fontFamily: 'var(--font-stamp)' }}
            >
              Now Playing · {mixtape.trackIndex + 1} of {songs.length}
            </p>
            <h2
              className="mt-0.5 truncate text-2xl text-[var(--ink)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {currentSong.title}
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">{currentSong.artist}</p>
            <p
              className="mt-2 rounded-lg border border-[var(--ink)]/25 bg-[var(--paper-elevated)] px-3 py-1.5 text-lg leading-snug text-[var(--ink)]"
              style={{ fontFamily: 'var(--font-hand)' }}
            >
              “{currentSong.note}”
            </p>
          </div>
        </div>

        {/* Scrubber & Transport Controls */}
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center gap-2.5 text-xs tabular-nums text-[var(--ink-muted)]">
            <span style={{ fontFamily: 'var(--font-os)' }} className="text-sm w-9">
              {formatSeconds(seek)}
            </span>
            <input
              type="range"
              min={0}
              max={duration}
              step={0.1}
              value={seek}
              aria-label="Seek track position"
              onChange={(e) => seekMixtape(Number(e.target.value))}
              className="h-2 flex-1 accent-[var(--ink)] cursor-pointer"
            />
            <span style={{ fontFamily: 'var(--font-os)' }} className="text-sm w-9 text-right">
              {mixtape.duration ? formatSeconds(duration) : currentSong.duration}
            </span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous track"
              className="flex size-10 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--paper-elevated)] text-[var(--ink)] hover:bg-[var(--paper-dark)] active:scale-95 transition-transform"
            >
              <SkipBack size={18} weight="duotone" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleMixtapePlay}
              aria-label={mixtape.isPlaying ? 'Pause track' : 'Play track'}
              className="flex size-12 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--mustard)] text-[var(--ink)] shadow-[var(--shadow-sm)] hover:bg-[var(--mustard-soft)] active:scale-95 transition-transform"
            >
              {mixtape.isPlaying ? (
                <Pause size={22} weight="fill" aria-hidden="true" />
              ) : (
                <Play size={22} weight="fill" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next track"
              className="flex size-10 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--paper-elevated)] text-[var(--ink)] hover:bg-[var(--paper-dark)] active:scale-95 transition-transform"
            >
              <SkipForward size={18} weight="duotone" aria-hidden="true" />
            </button>
          </div>
        </div>
      </PaperCard>

      {/* Tracklist with individual notes */}
      <div className="space-y-2">
        <h3
          className="text-xs uppercase tracking-widest text-[var(--ink-muted)] px-1"
          style={{ fontFamily: 'var(--font-stamp)' }}
        >
          Liner Notes
        </h3>
        {songs.map((song, idx) => {
          const isCurrent = idx === mixtape.trackIndex
          return (
            <button
              key={song.id}
              type="button"
              onClick={() => playMixtapeTrack(idx)}
              className={cn(
                'flex w-full items-start gap-3 rounded-xl border-2 border-[var(--ink)] p-3 text-left transition-colors',
                isCurrent
                  ? 'bg-[var(--mustard-soft)] shadow-[var(--shadow-sm)]'
                  : 'bg-[var(--paper-elevated)] hover:bg-[var(--paper-dark)]/60'
              )}
            >
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--ink)] bg-[var(--paper)]">
                <VinylRecord
                  size={18}
                  weight={isCurrent && mixtape.isPlaying ? 'fill' : 'duotone'}
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-sm text-[var(--ink)] truncate">
                    {song.title}
                  </span>
                  <span
                    className="text-xs text-[var(--ink-muted)] tabular-nums shrink-0"
                    style={{ fontFamily: 'var(--font-os)' }}
                  >
                    {song.duration}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)] text-pretty">
                  {song.note}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
