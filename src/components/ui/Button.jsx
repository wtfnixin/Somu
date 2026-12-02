import { cn } from '../../lib/cn'

const VARIANT_CLASSES = {
  primary:
    'bg-[var(--pink)] text-[var(--ink)] hover:bg-[var(--pink-soft)] border-2 border-[var(--ink)] shadow-[var(--shadow-sm)]',
  secondary:
    'bg-[var(--paper-elevated)] text-[var(--ink)] hover:bg-[var(--paper-dark)] border-2 border-[var(--ink)] shadow-[var(--shadow-sm)]',
  sage:
    'bg-[var(--sage-soft)] text-[var(--ink)] hover:bg-[var(--sage)] border-2 border-[var(--ink)] shadow-[var(--shadow-sm)]',
  ghost:
    'bg-transparent text-[var(--ink)] hover:bg-[var(--paper-dark)] border border-transparent hover:border-[var(--ink)]/30',
}

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-4 py-2 text-base rounded-xl',
  lg: 'px-6 py-2.5 text-lg rounded-xl',
}

/** Tactile ink-bordered button with subtle physical press feedback. */
export function Button({
  children,
  variant = 'secondary',
  size = 'md',
  className,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap select-none',
        'transition-[transform,background-color,box-shadow] duration-150 ease-out',
        'active:translate-y-[1px] active:scale-[0.98]',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
