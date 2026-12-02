import { cn } from '../../lib/cn'
import { Tape } from './Tape'

/**
 * Polaroid frame for the Memories grid.
 * Hovering straightens the gentle random tilt to 0deg and lifts cleanly.
 */
export function Polaroid({
  src,
  alt,
  caption,
  date,
  tilt = -1.5,
  tapeTone = 'pink',
  onClick,
  className,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ '--card-tilt': `${tilt}deg` }}
      aria-label={`Open memory: ${caption}`}
      className={cn(
        'polaroid-card group relative text-left bg-[#FFFDF8] text-[#4A3A33] p-2.5 pb-4 rounded-sm',
        'border-2 border-[var(--ink)] shadow-[var(--shadow)]',
        className
      )}
    >
      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-10">
        <Tape tone={tapeTone} angle={tilt * -1.1} className="w-14 h-4" />
      </div>

      <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--paper-dark)] border border-[var(--ink)]/20">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-2.5 px-0.5">
        <p
          className="text-lg leading-tight text-[#4A3A33] line-clamp-2"
          style={{ fontFamily: 'var(--font-hand)' }}
        >
          {caption}
        </p>
        {date ? (
          <p
            className="mt-1 text-[11px] tracking-wide text-[#6D5B52]"
            style={{ fontFamily: 'var(--font-stamp)' }}
          >
            {date}
          </p>
        ) : null}
      </div>
    </button>
  )
}
