import type { ActRecord } from '@/lib/types'

const OUTCOME_CONFIG = {
  allowed: {
    dot: 'bg-[#10b981]',
    badge: 'bg-[#064e3b] text-[#10b981]',
    label: 'ALLOWED',
    symbol: '✓',
    cardBorder: 'border-[#334155]',
    messageColor: 'text-[#f1f5f9]',
  },
  cancelled: {
    dot: 'bg-[#ef4444]',
    badge: 'bg-[#450a0a] text-[#ef4444]',
    label: 'CANCELLED',
    symbol: '✗',
    cardBorder: 'border-[#ef444440]',
    messageColor: 'text-[#fca5a5]',
  },
  undone: {
    dot: 'bg-[#64748b]',
    badge: 'bg-[#1e293b] text-[#64748b]',
    label: 'UNDONE',
    symbol: '↩',
    cardBorder: 'border-[#334155]',
    messageColor: 'text-[#94a3b8]',
  },
}

const CONFIDENCE_CONFIG = {
  high: { label: 'HIGH CONFIDENCE', className: 'bg-[#064e3b] text-[#6ee7b7]' },
  low: { label: 'LOW CONFIDENCE', className: 'bg-[#451a03] text-[#fbbf24]' },
} as const

const PATTERN_LABELS: Record<string, string> = {
  'quick-confirm': 'Quick Confirm',
  'read-confirm': 'Read + Confirm',
  'type-confirm': 'Type to Confirm',
}

const STAKES_LABELS: Record<string, string> = {
  low: 'low stakes',
  medium: 'medium stakes',
  high: 'high stakes · irreversible',
}

interface TransparencyTimelineProps {
  history: ActRecord[]
}

export function TransparencyTimeline({ history }: TransparencyTimelineProps) {
  const allowedCount = history.filter(r => r.outcome === 'allowed' || r.outcome === 'undone').length
  const cancelledCount = history.filter(r => r.outcome === 'cancelled').length

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="text-[#f1f5f9] text-sm font-semibold">Agent session complete</div>
          <div className="text-[#475569] text-xs mt-0.5">
            {history.length} actions · {allowedCount} allowed · {cancelledCount} cancelled
          </div>
        </div>
      </div>

      <div className="relative flex flex-col">
        <div className="absolute left-[14px] top-4 bottom-4 w-px bg-[#1e293b]" />

        {history.map((record, i) => {
          const cfg = OUTCOME_CONFIG[record.outcome]
          const confidence = CONFIDENCE_CONFIG[record.confidence]
          const isLast = i === history.length - 1

          return (
            <div key={i} className={`flex gap-3 items-start relative ${!isLast ? 'pb-4' : ''}`}>
              <div
                className={`w-7 h-7 ${cfg.dot} rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 z-10`}
              >
                {cfg.symbol}
              </div>

              <div className={`flex-1 bg-[#1e293b] rounded-lg px-3 py-2.5 border ${cfg.cardBorder}`}>
                <div className="flex justify-between items-start gap-2 mb-1">
                  <div className={`text-xs font-medium ${cfg.messageColor}`}>
                    {record.agentMessage}
                  </div>
                  <div className="text-[#475569] text-xs flex-shrink-0">{record.timestamp}</div>
                </div>

                <div className="flex gap-2 items-center flex-wrap">
                  <span className={`${cfg.badge} text-xs font-bold px-1.5 py-0.5 rounded tracking-wider`}>
                    {cfg.label}
                  </span>
                  <span className={`${confidence.className} text-xs font-bold px-1.5 py-0.5 rounded tracking-wider`}>
                    {confidence.label}
                  </span>
                  <span className="text-[#475569] text-xs">
                    {PATTERN_LABELS[record.pattern]} ·{' '}
                    {record.irreversible ? STAKES_LABELS['high'] : STAKES_LABELS[record.stakes]}
                  </span>
                </div>

                <div className="text-[#94a3b8] text-xs mt-1.5">{record.confidenceReason}</div>
                {record.behavioralDetail && (
                  <div className="text-[#475569] text-xs mt-1.5">{record.behavioralDetail}</div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-[#1e293b] flex justify-between items-center">
        <div className="text-[#475569] text-xs">↓ See the 5 patterns that powered this</div>
        <a
          href="#pattern-glossary"
          className="bg-[#6366f1] hover:bg-[#4f46e5] text-white text-xs px-3 py-1.5 rounded-md transition-colors"
        >
          View pattern glossary
        </a>
      </div>
    </div>
  )
}
