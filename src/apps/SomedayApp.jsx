import { useEffect, useState } from 'react'
import {
  AirplaneTilt,
  CalendarCheck,
  Check,
  CopySimple,
  EnvelopeOpen,
  Lock,
  Sparkle,
} from '@phosphor-icons/react'
import { content } from '../data/content'
import { useOSStore } from '../store/useOSStore'
import {
  formatCityTime,
  formatReadableDate,
  getDaysUntil,
  isDateUnlocked,
} from '../lib/dates'
import { Tabs } from '../components/ui/Tabs'
import { PaperCard } from '../components/ui/PaperCard'
import { Button } from '../components/ui/Button'
import { cn } from '../lib/cn'

export function SomedayApp({ activeTab = 'openwhen' }) {
  const setWindowTab = useOSStore((s) => s.setWindowTab)
  const bucketChecked = useOSStore((s) => s.bucketChecked)
  const toggleBucketItem = useOSStore((s) => s.toggleBucketItem)
  const openedOpenWhenIds = useOSStore((s) => s.openedOpenWhenIds)
  const markOpenWhenOpened = useOSStore((s) => s.markOpenWhenOpened)
  const showToast = useOSStore((s) => s.showToast)

  const [selectedNoteId, setSelectedNoteId] = useState(null)
  const [copiedPicks, setCopiedPicks] = useState(false)
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(timer)
  }, [])

  const tabs = [
    { id: 'openwhen', label: 'Open When…', icon: EnvelopeOpen },
    { id: 'bucket', label: 'Bucket List', icon: CalendarCheck },
    { id: 'nextmeet', label: 'Next Meet', icon: AirplaneTilt },
  ]

  const selectedNote = content.openWhen.find((n) => n.id === selectedNoteId) || null

  const handleOpenNote = (note) => {
    if (!isDateUnlocked(note.unlockDate, now)) return
    setSelectedNoteId(note.id)
    markOpenWhenOpened(note.id)
  }

  const handleCopyBucket = async () => {
    const chosen = content.bucketList.filter((item) => bucketChecked.includes(item.id))
    const textToCopy =
      chosen.length > 0
        ? `Bucket list picks from ${content.recipient.name}:\n` +
          chosen.map((c) => `- ${c.text}`).join('\n')
        : `Hey ${content.sender.name}, let's pick our first adventure from the birthday bucket list!`

    try {
      await navigator.clipboard.writeText(textToCopy)
      setCopiedPicks(true)
      showToast('Copied to clipboard', 'Ready to paste into a text!')
      setTimeout(() => setCopiedPicks(false), 2400)
    } catch {
      showToast('Take a quick screenshot!', 'Clipboard access is restricted here.')
    }
  }

  const daysUntilMeet = content.nextMeet.targetDate
    ? getDaysUntil(content.nextMeet.targetDate, now)
    : null

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={(tabId) => setWindowTab('someday', tabId)}
      />

      <div className="flex-1 min-h-0 overflow-y-auto scrapbook-scroll p-4 sm:p-6">
        {/* TAB 1: Open When... */}
        {activeTab === 'openwhen' ? (
          <div className="mx-auto max-w-xl space-y-4">
            <p className="text-xs text-[var(--ink-muted)]" style={{ fontFamily: 'var(--font-stamp)' }}>
              Little envelopes saved for whenever the day calls for one.
            </p>

            {selectedNote ? (
              <PaperCard surface="lined" className="p-5 pl-14 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p
                      className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
                      style={{ fontFamily: 'var(--font-stamp)' }}
                    >
                      Opened note
                    </p>
                    <h2
                      className="text-3xl text-[var(--ink)]"
                      style={{ fontFamily: 'var(--font-hand)' }}
                    >
                      {selectedNote.label}
                    </h2>
                  </div>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setSelectedNoteId(null)}
                  >
                    All Envelopes
                  </Button>
                </div>

                <p className="text-base leading-relaxed text-[var(--ink)] text-pretty">
                  {selectedNote.message}
                </p>

                <p
                  className="text-xl text-[var(--ink-muted)]"
                  style={{ fontFamily: 'var(--font-hand)' }}
                >
                  — {content.sender.name}
                </p>
              </PaperCard>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {content.openWhen.map((note) => {
                  const unlocked = isDateUnlocked(note.unlockDate, now)
                  const wasOpened = openedOpenWhenIds.includes(note.id)

                  return (
                    <button
                      key={note.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => handleOpenNote(note)}
                      className={cn(
                        'flex flex-col justify-between rounded-xl border-2 border-[var(--ink)] p-4 text-left shadow-[var(--shadow-sm)] transition-transform duration-150',
                        unlocked
                          ? 'bg-[var(--paper-elevated)] hover:-translate-y-0.5 hover:bg-[var(--pink-soft)]/50'
                          : 'bg-[var(--paper-dark)]/60 opacity-80 cursor-not-allowed'
                      )}
                    >
                      <div className="flex items-center justify-between w-full gap-2">
                        {unlocked ? (
                          <EnvelopeOpen size={22} weight="duotone" aria-hidden="true" />
                        ) : (
                          <Lock size={22} weight="duotone" aria-hidden="true" />
                        )}
                        <span
                          className={cn(
                            'rounded-full border border-[var(--ink)]/40 px-2 py-0.5 text-[10px] uppercase tracking-wide',
                            wasOpened
                              ? 'bg-[var(--sage-soft)] text-[var(--ink)]'
                              : 'bg-[var(--paper)] text-[var(--ink-muted)]'
                          )}
                          style={{ fontFamily: 'var(--font-stamp)' }}
                        >
                          {!unlocked
                            ? `Unlocks ${formatReadableDate(note.unlockDate)}`
                            : wasOpened
                              ? 'Opened'
                              : 'Ready'}
                        </span>
                      </div>
                      <p
                        className="mt-3 text-2xl leading-snug text-[var(--ink)]"
                        style={{ fontFamily: 'var(--font-hand)' }}
                      >
                        {note.label}
                      </p>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        ) : null}

        {/* TAB 2: Bucket List */}
        {activeTab === 'bucket' ? (
          <div className="mx-auto max-w-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2
                  className="text-3xl text-[var(--ink)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Things We Should Do Together
                </h2>
                <p className="text-xs text-[var(--ink-muted)]">
                  {bucketChecked.length} of {content.bucketList.length} picked (saved automatically on this device)
                </p>
              </div>

              <Button variant="sage" size="sm" onClick={handleCopyBucket}>
                <CopySimple size={16} weight="duotone" aria-hidden="true" />
                <span>{copiedPicks ? 'Copied!' : 'Copy Checked Picks'}</span>
              </Button>
            </div>

            <PaperCard surface="lined" className="p-4 pl-14 space-y-2.5">
              {content.bucketList.map((item) => {
                const checked = bucketChecked.includes(item.id)
                return (
                  <label
                    key={item.id}
                    className="flex items-start gap-3 rounded-lg px-2 py-1.5 cursor-pointer hover:bg-[var(--paper-dark)]/40 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleBucketItem(item.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border-2 border-[var(--ink)] transition-colors',
                        checked ? 'bg-[var(--sage)]' : 'bg-[var(--paper-elevated)]'
                      )}
                    >
                      {checked ? <Check size={13} weight="bold" /> : null}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span
                        className={cn(
                          'text-sm sm:text-[15px] leading-snug text-[var(--ink)]',
                          checked && 'line-through opacity-65'
                        )}
                      >
                        {item.text}
                      </span>
                    </div>
                    <span
                      className="shrink-0 rounded border border-[var(--ink)]/30 bg-[var(--paper)] px-2 py-0.5 text-[10px] text-[var(--ink-muted)]"
                      style={{ fontFamily: 'var(--font-stamp)' }}
                    >
                      {item.tag}
                    </span>
                  </label>
                )
              })}
            </PaperCard>
          </div>
        ) : null}

        {/* TAB 3: Next Time We Meet + Miles Apart, Same Sky */}
        {activeTab === 'nextmeet' ? (
          <div className="mx-auto max-w-xl space-y-4">
            <PaperCard surface="blush" className="p-5 text-center">
              <p
                className="text-xs uppercase tracking-widest text-[var(--ink-muted)]"
                style={{ fontFamily: 'var(--font-stamp)' }}
              >
                Next Time We Meet
              </p>

              {daysUntilMeet !== null && daysUntilMeet >= 0 ? (
                <>
                  <p
                    className="mt-2 text-5xl text-[var(--ink)] tabular-nums"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {daysUntilMeet === 0 ? 'Today!' : `${daysUntilMeet} days`}
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    Until {formatReadableDate(content.nextMeet.targetDate)}
                  </p>
                </>
              ) : (
                <>
                  <h2
                    className="mt-1 text-3xl text-[var(--ink)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {content.nextMeet.fallbackHeadline}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/90 text-pretty">
                    {content.nextMeet.fallbackNote}
                  </p>
                </>
              )}
            </PaperCard>

            {/* Miles Apart, Same Sky live city clock card */}
            <PaperCard surface="cream" className="p-4">
              <div className="flex items-center justify-between gap-2 text-center">
                <div className="flex-1">
                  <p
                    className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
                    style={{ fontFamily: 'var(--font-stamp)' }}
                  >
                    {content.recipient.name}
                  </p>
                  <p
                    className="text-2xl text-[var(--ink)]"
                    style={{ fontFamily: 'var(--font-hand)' }}
                  >
                    {content.recipient.city}
                  </p>
                  <p
                    className="text-lg tabular-nums text-[var(--ink-muted)]"
                    style={{ fontFamily: 'var(--font-os)' }}
                  >
                    {formatCityTime(content.recipient.timeZone, now)}
                  </p>
                </div>

                <div className="flex flex-col items-center px-2">
                  <Sparkle size={16} weight="duotone" className="text-[var(--ink)]" aria-hidden="true" />
                  <div className="my-1 w-14 sm:w-24 border-t-2 border-dashed border-[var(--ink)]/40" />
                  <span className="text-[11px] text-[var(--ink-muted)] whitespace-nowrap">
                    {content.nextMeet.distanceNote}
                  </span>
                </div>

                <div className="flex-1">
                  <p
                    className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
                    style={{ fontFamily: 'var(--font-stamp)' }}
                  >
                    {content.sender.name}
                  </p>
                  <p
                    className="text-2xl text-[var(--ink)]"
                    style={{ fontFamily: 'var(--font-hand)' }}
                  >
                    {content.sender.city}
                  </p>
                  <p
                    className="text-lg tabular-nums text-[var(--ink-muted)]"
                    style={{ fontFamily: 'var(--font-os)' }}
                  >
                    {formatCityTime(content.sender.timeZone, now)}
                  </p>
                </div>
              </div>
            </PaperCard>

            {/* Things to catch up on */}
            <PaperCard surface="grid" className="p-4 space-y-2">
              <h3
                className="text-2xl text-[var(--ink)]"
                style={{ fontFamily: 'var(--font-hand)' }}
              >
                Things to catch up on
              </h3>
              <ul className="space-y-1.5 text-sm text-[var(--ink)] list-disc pl-5">
                {content.nextMeet.catchUpList.map((topic, i) => (
                  <li key={i} className="leading-relaxed">
                    {topic}
                  </li>
                ))}
              </ul>
            </PaperCard>
          </div>
        ) : null}
      </div>
    </div>
  )
}
