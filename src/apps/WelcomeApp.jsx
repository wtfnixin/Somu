import { ArrowRight } from '@phosphor-icons/react'
import { content } from '../data/content'
import { useOSStore } from '../store/useOSStore'
import { Button } from '../components/ui/Button'
import { PaperCard } from '../components/ui/PaperCard'
import { Tape } from '../components/ui/Tape'
import { MacAppIcon } from '../components/ui/MacAppIcon'

export function WelcomeApp() {
  const openWindow = useOSStore((s) => s.openWindow)
  const closeWindow = useOSStore((s) => s.closeWindow)
  const { welcome, recipient } = content

  return (
    <div className="flex-1 min-h-0 overflow-y-auto scrapbook-scroll p-4 sm:p-5">
      <div className="mx-auto max-w-lg space-y-4">
        <div className="text-center">
          <p
            className="text-xs uppercase tracking-widest text-[var(--ink-muted)]"
            style={{ fontFamily: 'var(--font-stamp)' }}
          >
            README.txt · {recipient.birthday}
          </p>
          <h1
            className="mt-1 text-3xl sm:text-4xl text-[var(--ink)] text-balance"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {welcome.headline}
          </h1>
          <p
            className="mt-0.5 text-lg sm:text-xl text-[var(--ink-muted)]"
            style={{ fontFamily: 'var(--font-hand)' }}
          >
            {welcome.subhead}
          </p>
        </div>

        {/* Small 3-photo mini collage */}
        <div className="grid grid-cols-3 gap-3 pt-1 max-w-md mx-auto">
          {welcome.collageImages.map((img, i) => {
            const tilts = ['-2deg', '1.5deg', '-1.5deg']
            const tones = ['pink', 'sage', 'mustard']
            return (
              <div
                key={img.src}
                style={{ transform: `rotate(${tilts[i % tilts.length]})` }}
                className="relative rounded-sm border-2 border-[var(--ink)] bg-[#FFFDF8] p-1 pb-2.5 shadow-[var(--shadow-sm)]"
              >
                <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                  <Tape tone={tones[i % tones.length]} angle={i === 1 ? -4 : 3} className="w-10 h-3.5" />
                </div>
                <div className="aspect-[4/3] overflow-hidden bg-[var(--paper-dark)]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )
          })}
        </div>

        <PaperCard surface="grid" className="px-4 py-3.5 space-y-2.5">
          {welcome.paragraphs.map((text, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-[var(--ink)] text-pretty"
            >
              {text}
            </p>
          ))}
        </PaperCard>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Button
            variant="primary"
            onClick={() => {
              closeWindow('welcome')
              openWindow('letter')
            }}
          >
            <MacAppIcon id="letter" size={18} />
            <span>Open Letter.doc</span>
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => openWindow('scrapbook')}>
              <MacAppIcon id="scrapbook" size={17} />
              <span>Scrapbook</span>
            </Button>
            <Button variant="secondary" size="sm" onClick={() => openWindow('mixtape')}>
              <MacAppIcon id="mixtape" size={17} />
              <span>Mixtape</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
