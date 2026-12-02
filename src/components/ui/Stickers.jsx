/** Sparse, handmade inline SVG scrapbook doodles (no clutter). */

export function StarDoodle({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 3 L19.2 11.8 L28.5 12.4 L21.4 18.4 L23.6 27.5 L16 22.6 L8.4 27.5 L10.6 18.4 L3.5 12.4 L12.8 11.8 Z"
        fill="var(--mustard)"
        fillOpacity="0.65"
        stroke="var(--ink)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LeafDoodle({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 29 C8 16, 17 8, 29 7 C28 19, 20 28, 7 29 Z"
        fill="var(--sage)"
        fillOpacity="0.55"
        stroke="var(--ink)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M6 30 C13 23, 19 17, 26 10"
        stroke="var(--ink)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function FlowerDoodle({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="18" cy="10" r="4.5" fill="var(--pink)" fillOpacity="0.7" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="25.6" cy="15.5" r="4.5" fill="var(--pink)" fillOpacity="0.7" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="22.7" cy="24.5" r="4.5" fill="var(--pink)" fillOpacity="0.7" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="13.3" cy="24.5" r="4.5" fill="var(--pink)" fillOpacity="0.7" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="10.4" cy="15.5" r="4.5" fill="var(--pink)" fillOpacity="0.7" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="18" cy="18" r="4" fill="var(--mustard)" stroke="var(--ink)" strokeWidth="1.4" />
    </svg>
  )
}

export function SparkleDoodle({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2 Q13 11 22 12 Q13 13 12 22 Q11 13 2 12 Q11 11 12 2 Z"
        fill="var(--mustard)"
        fillOpacity="0.7"
        stroke="var(--ink)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}
