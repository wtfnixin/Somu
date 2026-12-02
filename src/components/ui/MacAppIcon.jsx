import { useId } from 'react'
import { cn } from '../../lib/cn'

/**
 * Tactile Mac-style squircle app icons tuned to the warm scrapbook palette.
 * Uses unique per-instance SVG IDs so gradients never collide across Desktop,
 * Taskbar, Window title bars, and Start Menu.
 */
export function MacAppIcon({ id, size = 60, className }) {
  const uid = useId().replace(/:/g, '')

  const renderArtwork = () => {
    switch (id) {
      case 'welcome':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFDF8" />
                <stop offset="100%" stopColor="#F2E7D2" />
              </linearGradient>
              <linearGradient id={`${uid}-hdr`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ECC570" />
                <stop offset="100%" stopColor="#D5A243" />
              </linearGradient>
              <clipPath id={`${uid}-clip`}>
                <rect x="2" y="2" width="60" height="60" rx="14.5" />
              </clipPath>
            </defs>
            <g clipPath={`url(#${uid}-clip)`}>
              <rect x="2" y="2" width="60" height="60" fill={`url(#${uid}-bg)`} />
              {/* Classic Mac Notes yellow top bar */}
              <rect x="2" y="2" width="60" height="16" fill={`url(#${uid}-hdr)`} />
              <line x1="2" y1="18" x2="62" y2="18" stroke="#4A3A33" strokeOpacity="0.22" strokeWidth="1.2" />
              {/* Ruled notepad lines */}
              <line x1="10" y1="27" x2="54" y2="27" stroke="#4A3A33" strokeOpacity="0.16" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="10" y1="35" x2="54" y2="35" stroke="#4A3A33" strokeOpacity="0.16" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="10" y1="43" x2="48" y2="43" stroke="#4A3A33" strokeOpacity="0.16" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="10" y1="51" x2="40" y2="51" stroke="#4A3A33" strokeOpacity="0.16" strokeWidth="1.4" strokeLinecap="round" />
              {/* Handwritten ink scribble accent */}
              <path
                d="M13 24.5 C19 22.5, 25 26.5, 32 24 C36 22.8, 39 24.5, 42 24"
                fill="none"
                stroke="#4A3A33"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M13 32.5 C18 31.5, 22 33.5, 29 32.5"
                fill="none"
                stroke="#C97B86"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Small bottom-right page curl */}
              <path d="M47 62 L62 47 L62 62 Z" fill="#E3D4BA" />
              <path d="M47 62 L47 49 Q47 47 49 47 L62 47 Z" fill="#FFFDF8" stroke="#4A3A33" strokeOpacity="0.2" strokeWidth="1" />
            </g>
          </>
        )

      case 'letter':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-mailbg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F8E4E7" />
                <stop offset="100%" stopColor="#DC9CA6" />
              </linearGradient>
              <linearGradient id={`${uid}-env`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFDF9" />
                <stop offset="100%" stopColor="#F2E8D7" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="14.5" fill={`url(#${uid}-mailbg)`} />
            {/* Embossed Mail Envelope */}
            <rect
              x="10"
              y="17"
              width="44"
              height="30"
              rx="4.5"
              fill={`url(#${uid}-env)`}
              stroke="#4A3A33"
              strokeOpacity="0.72"
              strokeWidth="1.6"
            />
            <path
              d="M11 45 L25 32 M53 45 L39 32"
              stroke="#4A3A33"
              strokeOpacity="0.28"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M11 19 L32 35 L53 19"
              fill="none"
              stroke="#4A3A33"
              strokeOpacity="0.72"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Tiny dusty rose wax seal */}
            <circle cx="32" cy="34" r="5.5" fill="#C96F7C" stroke="#4A3A33" strokeOpacity="0.75" strokeWidth="1.3" />
            <circle cx="32" cy="34" r="2.2" fill="#F9E5E8" fillOpacity="0.8" />
          </>
        )

      case 'scrapbook': {
        const petals = [
          { angle: 0, color: '#E38B96' },
          { angle: 45, color: '#E9AA6B' },
          { angle: 90, color: '#E2C05B' },
          { angle: 135, color: '#9DBE8D' },
          { angle: 180, color: '#87B5A7' },
          { angle: 225, color: '#8EA8C3' },
          { angle: 270, color: '#AF9CC2' },
          { angle: 315, color: '#D98EAB' },
        ]
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-photobg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F3EBDC" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="14.5" fill={`url(#${uid}-photobg)`} />
            {/* Iconic Apple Photos 8-petal flower emblem in scrapbook pastels */}
            <g transform="translate(32, 32)">
              {petals.map((p) => (
                <ellipse
                  key={p.angle}
                  cx="0"
                  cy="-12.5"
                  rx="5.8"
                  ry="10.2"
                  fill={p.color}
                  fillOpacity="0.86"
                  transform={`rotate(${p.angle})`}
                  style={{ mixBlendMode: 'multiply' }}
                />
              ))}
              <circle cx="0" cy="0" r="4.5" fill="#FFFDF9" />
            </g>
          </>
        )
      }

      case 'mixtape':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-musbg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F0B5A8" />
                <stop offset="100%" stopColor="#D37C8A" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="14.5" fill={`url(#${uid}-musbg)`} />
            {/* Vinyl disc silhouette behind Mac music note */}
            <circle cx="32" cy="32" r="20" fill="#3B2E29" fillOpacity="0.92" />
            <circle cx="32" cy="32" r="15.5" fill="none" stroke="#FFFDF8" strokeOpacity="0.14" strokeWidth="1" />
            <circle cx="32" cy="32" r="11" fill="none" stroke="#FFFDF8" strokeOpacity="0.14" strokeWidth="1" />
            {/* Double eighth note */}
            <path
              d="M27 38 V23.5 L40 20.5 V35"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="27" y1="26.5" x2="40" y2="23.5" stroke="#F4D3D7" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="24.2" cy="38.2" r="3.6" fill="#FFF8EE" />
            <circle cx="37.2" cy="35.2" r="3.6" fill="#FFF8EE" />
          </>
        )

      case 'someday':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-safbg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DCE9DC" />
                <stop offset="100%" stopColor="#94AE90" />
              </linearGradient>
              <linearGradient id={`${uid}-dial`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8AA99B" />
                <stop offset="100%" stopColor="#668579" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="14.5" fill={`url(#${uid}-safbg)`} />
            {/* Outer white compass bezel */}
            <circle cx="32" cy="32" r="21" fill="#FFFDF8" stroke="#4A3A33" strokeOpacity="0.28" strokeWidth="1.2" />
            <circle cx="32" cy="32" r="18" fill={`url(#${uid}-dial)`} />
            {/* Cardinal ticks */}
            <g stroke="#FFFDF8" strokeOpacity="0.75" strokeWidth="1.4" strokeLinecap="round">
              <line x1="32" y1="16" x2="32" y2="19" />
              <line x1="32" y1="45" x2="32" y2="48" />
              <line x1="16" y1="32" x2="19" y2="32" />
              <line x1="45" y1="32" x2="48" y2="32" />
            </g>
            {/* Classic angled Mac Safari compass needle */}
            <g transform="translate(32, 32) rotate(42)">
              <polygon points="0,-14 4.2,0 -4.2,0" fill="#DE7E89" />
              <polygon points="0,14 4.2,0 -4.2,0" fill="#FFFDF8" />
              <circle cx="0" cy="0" r="2.2" fill="#4A3A33" />
            </g>
          </>
        )

      case 'settings':
      default:
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-setbg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EFE7D8" />
                <stop offset="100%" stopColor="#C8BBA7" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="14.5" fill={`url(#${uid}-setbg)`} />
            <g transform="translate(32, 32)">
              {Array.from({ length: 8 }).map((_, i) => (
                <rect
                  key={i}
                  x="-3.2"
                  y="-19"
                  width="6.4"
                  height="7"
                  rx="2"
                  fill="#6E5D55"
                  transform={`rotate(${i * 45})`}
                />
              ))}
              <circle cx="0" cy="0" r="14" fill="#827067" />
              <circle cx="0" cy="0" r="9.5" fill="#F4ECDE" />
              <circle cx="0" cy="0" r="4.5" fill="#6E5D55" />
            </g>
          </>
        )
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn('shrink-0 select-none', className)}
      style={{
        filter: 'drop-shadow(0 3px 5px rgba(74, 58, 51, 0.18))',
      }}
    >
      {renderArtwork()}
      {/* Subtle glossy top edge & warm ink border for authentic Mac squircle craft */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14.5"
        fill="none"
        stroke="#4A3A33"
        strokeOpacity="0.55"
        strokeWidth="1.6"
      />
      <path
        d="M16.5 3.2 H47.5"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  )
}
