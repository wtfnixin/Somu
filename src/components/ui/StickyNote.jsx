import { cn } from '../../lib/cn'
import { Tape } from './Tape'

const NOTE_TONES = {
  mustard: 'bg-[var(--mustard-soft)]',
  pink: 'bg-[var(--pink-soft)]',
  sage: 'bg-[var(--sage-soft)]',
  cream: 'bg-[var(--paper-elevated)]',
}

/** Slightly tilted sticky note with washi tape at the top center. */
export function StickyNote({
  children,
  tone = 'mustard',
  tapeTone = 'sage',
  tilt = -1.5,
  className,
}) {
  return (
    <div
      style={{ '--card-tilt': `${tilt}deg` }}
      className={cn(
        'sticky-note-card relative rounded-lg border-2 border-[var(--ink)] shadow-[var(--shadow)] pt-5 pb-4 px-4',
        NOTE_TONES[tone] || NOTE_TONES.mustard,
        className
      )}
    >
      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
        <Tape tone={tapeTone} angle={tilt * -1.4} className="w-14 h-4" />
      </div>
      {children}
    </div>
  )
}
