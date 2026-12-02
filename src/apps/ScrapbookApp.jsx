import { useCallback, useEffect, useState } from 'react'
import {
  ArrowCounterClockwise,
  CaretLeft,
  CaretRight,
  ChatCircleText,
  Heart,
  ImagesSquare,
  Pause,
  Play,
  Sparkle,
  Star,
  Waveform,
  X,
} from '@phosphor-icons/react'
import { content } from '../data/content'
import { useOSStore } from '../store/useOSStore'
import { Tabs } from '../components/ui/Tabs'
import { Polaroid } from '../components/ui/Polaroid'
import { StickyNote } from '../components/ui/StickyNote'
import { PaperCard } from '../components/ui/PaperCard'
import { Button } from '../components/ui/Button'
import { cn } from '../lib/cn'

export function ScrapbookApp({ activeTab = 'polaroids' }) {
  const setWindowTab = useOSStore((s) => s.setWindowTab)
  const playingVoiceId = useOSStore((s) => s.playingVoiceId)
  const toggleVoiceNote = useOSStore((s) => s.toggleVoiceNote)

  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [isFlipped, setIsFlipped] = useState(false)

  const hasWishesOrVoice =
    (content.voiceNotes && content.voiceNotes.length > 0) ||
    (content.wishes && content.wishes.length > 0)

  const tabs = [
    { id: 'polaroids', label: 'Polaroids', icon: ImagesSquare },
    { id: 'appreciation', label: 'Little Things', icon: Heart },
    { id: 'stars', label: 'Stars & Stone', icon: Star },
    ...(hasWishesOrVoice
      ? [{ id: 'wishes', label: 'Voices & Wishes', icon: ChatCircleText }]
      : []),
  ]

  const memories = content.memories
  const activeMemory = lightboxIdx !== null ? memories[lightboxIdx] : null

  const openLightbox = (idx) => {
    setLightboxIdx(idx)
    setIsFlipped(false)
  }

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null)
    setIsFlipped(false)
  }, [])

  const prevMemory = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i - 1 + memories.length) % memories.length))
    setIsFlipped(false)
  }, [memories.length])

  const nextMemory = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % memories.length))
    setIsFlipped(false)
  }, [memories.length])

  useEffect(() => {
    if (lightboxIdx === null) return
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        closeLightbox()
      } else if (e.key === 'ArrowLeft') {
        prevMemory()
      } else if (e.key === 'ArrowRight') {
        nextMemory()
      }
    }
    window.addEventListener('keydown', handleKey, true)
    return () => window.removeEventListener('keydown', handleKey, true)
  }, [lightboxIdx, closeLightbox, prevMemory, nextMemory])

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={(tabId) => setWindowTab('scrapbook', tabId)}
      />

      <div className="flex-1 min-h-0 overflow-y-auto scrapbook-scroll p-4 sm:p-6">
        {activeTab === 'polaroids' ? (
          <div className="space-y-4">
            <p className="text-xs text-[var(--ink-muted)]" style={{ fontFamily: 'var(--font-stamp)' }}>
              Click any Polaroid to open and flip it for the story behind the photo.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-2">
              {memories.map((mem, idx) => (
                <Polaroid
                  key={mem.id}
                  src={mem.src}
                  alt={mem.alt}
                  caption={mem.caption}
                  date={mem.date}
                  tilt={mem.tilt}
                  tapeTone={mem.tapeTone}
                  onClick={() => openLightbox(idx)}
                />
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === 'appreciation' ? (
          <div className="space-y-7 max-w-2xl mx-auto">
            {/* Sticky notes: Things I Appreciate */}
            <section className="space-y-3">
              <h2
                className="text-3xl text-[var(--ink)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Things I Appreciate About You
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {content.appreciation.map((note) => (
                  <StickyNote
                    key={note.id}
                    tone={note.tone}
                    tapeTone={note.tapeTone}
                    tilt={note.tilt}
                  >
                    <h3
                      className="text-xl text-[var(--ink)]"
                      style={{ fontFamily: 'var(--font-hand)' }}
                    >
                      {note.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]/90 text-pretty">
                      {note.body}
                    </p>
                  </StickyNote>
                ))}
              </div>
            </section>

            {/* Reminds Me Of You */}
            <section className="space-y-3">
              <h2
                className="text-3xl text-[var(--ink)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Everyday Things That Remind Me of You
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {content.remindsMe.map((item) => (
                  <PaperCard key={item.id} surface="grid" className="p-3.5">
                    <p
                      className="text-xl text-[var(--ink)]"
                      style={{ fontFamily: 'var(--font-hand)' }}
                    >
                      {item.item}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {item.reason}
                    </p>
                  </PaperCard>
                ))}
              </div>
            </section>

            {/* If You Were... Moodboard */}
            <section className="space-y-3">
              <h2
                className="text-3xl text-[var(--ink)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                You, If You Were…
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {content.moodboard.map((card) => (
                  <PaperCard key={card.id} surface="cream" className="p-3 overflow-hidden">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--ink)]/30 bg-[var(--paper-dark)]">
                      <img
                        src={card.image}
                        alt={card.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p
                      className="mt-2.5 text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
                      style={{ fontFamily: 'var(--font-stamp)' }}
                    >
                      {card.category}
                    </p>
                    <h3
                      className="text-2xl text-[var(--ink)] leading-tight"
                      style={{ fontFamily: 'var(--font-hand)' }}
                    >
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)] text-pretty">
                      {card.caption}
                    </p>
                  </PaperCard>
                ))}
              </div>
            </section>
          </div>
        ) : null}

        {activeTab === 'stars' ? (
          <div className="mx-auto max-w-lg space-y-4">
            <PaperCard surface="cream" className="p-5 text-center relative overflow-hidden">
              {/* Simple constellation SVG */}
              <svg
                viewBox="0 0 220 90"
                className="mx-auto mb-2 w-48 h-20"
                aria-hidden="true"
              >
                <path
                  d="M28 58 L74 34 L118 46 L156 22 L192 40"
                  fill="none"
                  stroke="var(--ink)"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                {[
                  [28, 58, 4],
                  [74, 34, 5.5],
                  [118, 46, 4],
                  [156, 22, 6],
                  [192, 40, 4.5],
                ].map(([cx, cy, r], i) => (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="var(--mustard)"
                    stroke="var(--ink)"
                    strokeWidth="1.5"
                  />
                ))}
              </svg>

              <p
                className="text-xs uppercase tracking-widest text-[var(--ink-muted)]"
                style={{ fontFamily: 'var(--font-stamp)' }}
              >
                {content.astrology.dateRange} · {content.astrology.element}
              </p>
              <h2
                className="mt-1 text-4xl text-[var(--ink)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {content.astrology.sign}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink)] text-pretty">
                {content.astrology.personality}
              </p>
            </PaperCard>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PaperCard surface="sage" className="p-4">
                <p
                  className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
                  style={{ fontFamily: 'var(--font-stamp)' }}
                >
                  Birthstone
                </p>
                <h3
                  className="mt-1 text-2xl text-[var(--ink)]"
                  style={{ fontFamily: 'var(--font-hand)' }}
                >
                  {content.astrology.birthstone}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]/90">
                  {content.astrology.birthstoneMeaning}
                </p>
              </PaperCard>

              <PaperCard surface="mustard" className="p-4">
                <p
                  className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
                  style={{ fontFamily: 'var(--font-stamp)' }}
                >
                  Lucky Palette
                </p>
                <h3
                  className="mt-1 text-2xl text-[var(--ink)]"
                  style={{ fontFamily: 'var(--font-hand)' }}
                >
                  {content.astrology.luckyColorName}
                </h3>
                <div className="mt-2.5 flex items-center gap-2">
                  {content.astrology.luckySwatches.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      style={{ backgroundColor: hex }}
                      className="size-6 rounded-full border-2 border-[var(--ink)]"
                    />
                  ))}
                </div>
              </PaperCard>
            </div>

            <PaperCard surface="lined" className="p-4 pl-14">
              <div className="flex items-center gap-1.5 text-[var(--ink)]">
                <Sparkle size={16} weight="duotone" aria-hidden="true" />
                <h3
                  className="text-2xl"
                  style={{ fontFamily: 'var(--font-hand)' }}
                >
                  Your Year Ahead
                </h3>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[var(--ink)] text-pretty">
                {content.astrology.yearAhead}
              </p>
            </PaperCard>
          </div>
        ) : null}

        {activeTab === 'wishes' ? (
          <div className="mx-auto max-w-xl space-y-6">
            {content.voiceNotes?.length ? (
              <section className="space-y-3">
                <h2
                  className="text-3xl text-[var(--ink)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Voice Notes
                </h2>
                {content.voiceNotes.map((vn) => {
                  const playing = playingVoiceId === vn.id
                  return (
                    <PaperCard key={vn.id} surface="blush" className="p-4 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <button
                            type="button"
                            onClick={() => toggleVoiceNote(vn.id, vn.audioUrl)}
                            aria-label={playing ? `Pause voice note from ${vn.from}` : `Play voice note from ${vn.from}`}
                            className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--paper-elevated)] text-[var(--ink)] shadow-[var(--shadow-sm)] hover:bg-[var(--mustard-soft)] active:scale-95"
                          >
                            {playing ? (
                              <Pause size={18} weight="fill" aria-hidden="true" />
                            ) : (
                              <Play size={18} weight="fill" aria-hidden="true" />
                            )}
                          </button>
                          <div className="min-w-0">
                            <p className="font-semibold text-sm text-[var(--ink)] truncate">
                              {vn.label}
                            </p>
                            <p
                              className="text-xs text-[var(--ink-muted)]"
                              style={{ fontFamily: 'var(--font-stamp)' }}
                            >
                              From {vn.from} · {vn.durationLabel}
                            </p>
                          </div>
                        </div>
                        <Waveform size={22} weight="duotone" className="shrink-0 text-[var(--ink)]/70" aria-hidden="true" />
                      </div>
                      {vn.transcript ? (
                        <p className="rounded-lg border border-[var(--ink)]/20 bg-[var(--paper-elevated)] p-3 text-xs leading-relaxed text-[var(--ink-muted)] italic">
                          “{vn.transcript}”
                        </p>
                      ) : null}
                    </PaperCard>
                  )
                })}
              </section>
            ) : null}

            {content.wishes?.length ? (
              <section className="space-y-3">
                <h2
                  className="text-3xl text-[var(--ink)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Birthday Wishes
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {content.wishes.map((w) => (
                    <PaperCard key={w.id} surface="grid" className="p-4">
                      <p className="text-sm leading-relaxed text-[var(--ink)] text-pretty">
                        “{w.note}”
                      </p>
                      <p
                        className="mt-2.5 text-xl text-[var(--ink)]"
                        style={{ fontFamily: 'var(--font-hand)' }}
                      >
                        — {w.from}
                      </p>
                    </PaperCard>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Polaroid Lightbox Modal with 3D Flip */}
      {activeMemory ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Memory viewer: ${activeMemory.caption}`}
          onClick={closeLightbox}
          className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-[#231C19]/70 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md space-y-3"
          >
            <div className="flex items-center justify-between gap-2 text-[#F7F0E1]">
              <span className="text-xs uppercase tracking-wider" style={{ fontFamily: 'var(--font-stamp)' }}>
                {lightboxIdx + 1} / {memories.length} · {activeMemory.location}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close memory viewer"
                className="flex size-8 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--paper-elevated)] text-[var(--ink)]"
              >
                <X size={15} weight="bold" aria-hidden="true" />
              </button>
            </div>

            {/* 3D Flip Container */}
            <div className="perspective-1000">
              <div
                className={cn(
                  'relative w-full transition-transform duration-500 preserve-3d',
                  isFlipped && 'rotate-y-180'
                )}
              >
                {/* Front: Polaroid Photo */}
                <div className="backface-hidden rounded-md border-2 border-[var(--ink)] bg-[#FFFDF8] p-3.5 pb-6 shadow-[var(--shadow-lg)] text-[#4A3A33]">
                  <div className="aspect-[4/3] w-full overflow-hidden border border-[#4A3A33]/20 bg-[#EBDDC4]">
                    <img
                      src={activeMemory.src}
                      alt={activeMemory.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <p
                      className="text-2xl leading-tight"
                      style={{ fontFamily: 'var(--font-hand)' }}
                    >
                      {activeMemory.caption}
                    </p>
                    <span
                      className="shrink-0 text-xs text-[#6D5B52]"
                      style={{ fontFamily: 'var(--font-stamp)' }}
                    >
                      {activeMemory.date}
                    </span>
                  </div>
                </div>

                {/* Back: Story Behind the Photo */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-md border-2 border-[var(--ink)] dot-paper p-6 shadow-[var(--shadow-lg)] text-[#4A3A33] flex flex-col justify-between">
                  <div>
                    <p
                      className="text-xs uppercase tracking-widest text-[#6D5B52]"
                      style={{ fontFamily: 'var(--font-stamp)' }}
                    >
                      {activeMemory.date} · {activeMemory.location}
                    </p>
                    <h3
                      className="mt-1 text-3xl text-[#4A3A33]"
                      style={{ fontFamily: 'var(--font-hand)' }}
                    >
                      {activeMemory.caption}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#4A3A33] text-pretty">
                      {activeMemory.story}
                    </p>
                  </div>
                  <p
                    className="text-sm text-[#6D5B52]"
                    style={{ fontFamily: 'var(--font-stamp)' }}
                  >
                    Note from {content.sender.name}
                  </p>
                </div>
              </div>
            </div>

            {/* Viewer Navigation & Flip Controls */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <Button variant="secondary" size="sm" onClick={prevMemory} aria-label="Previous photo">
                <CaretLeft size={16} weight="bold" aria-hidden="true" />
                <span>Prev</span>
              </Button>

              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsFlipped((f) => !f)}
              >
                <ArrowCounterClockwise size={16} weight="duotone" aria-hidden="true" />
                <span>{isFlipped ? 'See Photo' : 'Flip for Story'}</span>
              </Button>

              <Button variant="secondary" size="sm" onClick={nextMemory} aria-label="Next photo">
                <span>Next</span>
                <CaretRight size={16} weight="bold" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
