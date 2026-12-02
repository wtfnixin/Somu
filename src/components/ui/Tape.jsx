import { cn } from '../../lib/cn'

const TONE_MAP = {
  pink: 'bg-[var(--pink)]/75',
  sage: 'bg-[var(--sage)]/75',
  mustard: 'bg-[var(--mustard)]/70',
  cream: 'bg-[var(--paper-dark)]/85',
}

/** Decorative pastel washi tape strip for photos, sticky notes, and cards. */
export function Tape({
  tone = 'pink',
  angle = -4,
  className,
}) {
  return (
    <span
      aria-hidden="true"
      style={{ transform: `rotate(${angle}deg)` }}
      className={cn(
        'washi-tape pointer-events-none inline-block h-5 w-16',
        TONE_MAP[tone] || TONE_MAP.pink,
        className
      )}
    />
  )
}
