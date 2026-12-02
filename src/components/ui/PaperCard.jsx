import { cn } from '../../lib/cn'

const SURFACE_MAP = {
  cream: 'bg-[var(--paper-elevated)]',
  lined: 'lined-paper',
  grid: 'grid-paper',
  dot: 'dot-paper',
  blush: 'bg-[var(--pink-soft)]',
  sage: 'bg-[var(--sage-soft)]',
  mustard: 'bg-[var(--mustard-soft)]',
}

/** Reusable scrapbook card with 2px warm ink border and hard-offset shadow. */
export function PaperCard({
  children,
  surface = 'cream',
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        'rounded-xl border-2 border-[var(--ink)] shadow-[var(--shadow)] p-4 text-[var(--ink)]',
        SURFACE_MAP[surface] || SURFACE_MAP.cream,
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
