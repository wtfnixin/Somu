import { cn } from '../../lib/cn'

/** Accessible tab strip inside consolidated scrapbook windows. */
export function Tabs({ tabs, activeTab, onChange, className }) {
  return (
    <div
      role="tablist"
      aria-label="Section tabs"
      className={cn(
        'flex items-center gap-1.5 overflow-x-auto border-b-2 border-[var(--ink)]/20 bg-[var(--paper-dark)]/50 px-3 py-2 shrink-0',
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab
        const Icon = tab.icon
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-150',
              isActive
                ? 'bg-[var(--paper-elevated)] text-[var(--ink)] border-2 border-[var(--ink)] shadow-[var(--shadow-sm)]'
                : 'text-[var(--ink-muted)] hover:bg-[var(--paper-elevated)]/60 hover:text-[var(--ink)] border-2 border-transparent'
            )}
          >
            {Icon ? <Icon size={16} weight={isActive ? 'duotone' : 'regular'} aria-hidden="true" /> : null}
            <span>{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}
