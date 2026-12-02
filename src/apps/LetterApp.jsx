import { motion } from 'motion/react'
import { Printer, TextAa } from '@phosphor-icons/react'
import { content } from '../data/content'
import { useOSStore } from '../store/useOSStore'
import { WaxSealEnvelope } from '../components/ui/WaxSeal'
import { Button } from '../components/ui/Button'
import { cn } from '../lib/cn'

export function LetterApp() {
  const letterUnsealed = useOSStore((s) => s.letterUnsealed)
  const unsealLetter = useOSStore((s) => s.unsealLetter)
  const easyRead = useOSStore((s) => s.letterEasyRead)
  const toggleEasyRead = useOSStore((s) => s.toggleLetterEasyRead)

  const { letter, recipient } = content

  if (!letterUnsealed) {
    return (
      <div className="flex-1 min-h-0 overflow-y-auto scrapbook-scroll flex items-center justify-center p-4">
        <WaxSealEnvelope
          recipientName={recipient.name}
          initial={recipient.initial || recipient.name[0]}
          onUnseal={unsealLetter}
        />
      </div>
    )
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ink)]/20 bg-[var(--paper-dark)]/45 px-4 py-2 shrink-0">
        <span
          className="text-xs tracking-wider text-[var(--ink-muted)]"
          style={{ fontFamily: 'var(--font-stamp)' }}
        >
          {letter.stamp}
        </span>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={easyRead ? 'sage' : 'secondary'}
            onClick={toggleEasyRead}
            aria-pressed={easyRead}
            title="Switch between handwriting and easy-read serif font"
          >
            <TextAa size={15} weight="duotone" aria-hidden="true" />
            <span>{easyRead ? 'Handwriting' : 'Easy-Read Font'}</span>
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => window.print()}
            title="Print or save this letter as a PDF keepsake"
          >
            <Printer size={15} weight="duotone" aria-hidden="true" />
            <span className="hidden sm:inline">Save PDF</span>
          </Button>
        </div>
      </div>

      {/* Lined Paper Sheet */}
      <div className="flex-1 min-h-0 overflow-y-auto scrapbook-scroll p-4 sm:p-6">
        <article
          className={cn(
            'print-only-letter mx-auto max-w-xl rounded-xl border-2 border-[var(--ink)] shadow-[var(--shadow)]',
            easyRead ? 'dot-paper py-7 px-6 sm:px-8 space-y-5' : 'lined-paper py-6 pr-6 pl-14 sm:pl-16 space-y-[32px]'
          )}
        >
          <p
            className={cn(
              'text-[var(--ink)]',
              easyRead ? 'text-xl font-semibold' : 'text-[28px] leading-[32px]'
            )}
            style={{ fontFamily: easyRead ? 'var(--font-serif)' : 'var(--font-hand)' }}
          >
            {letter.salutation}
          </p>

          <div className={easyRead ? 'space-y-4' : 'space-y-[32px]'}>
            {letter.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.08, 0.3), ease: 'easeOut' }}
                className={cn(
                  'text-[var(--ink)] text-pretty',
                  easyRead
                    ? 'text-[16px] leading-[1.85]'
                    : 'text-[21px] leading-[32px]'
                )}
                style={{ fontFamily: easyRead ? 'var(--font-serif)' : 'var(--font-hand)' }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <div className="pt-4 border-t border-[var(--ink)]/20 flex items-end justify-between gap-4">
            <div>
              <p
                className={cn(
                  'text-[var(--ink-muted)]',
                  easyRead ? 'text-base italic' : 'text-xl'
                )}
                style={{ fontFamily: easyRead ? 'var(--font-serif)' : 'var(--font-hand)' }}
              >
                {letter.closing}
              </p>
              <p
                className="mt-1 text-3xl text-[var(--ink)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {letter.signature}
              </p>
            </div>

            <div
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--pink-soft)] text-lg text-[var(--ink)] shadow-[var(--shadow-sm)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {content.sender.name[0]}
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}
