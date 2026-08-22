import type { Confidence } from '@/lib/types'

const CONFIG = {
  high: {
    label: 'High confidence',
    icon: '✓',
    shell: 'border-[#34d39955] bg-[#052e2b]',
    badge: 'bg-[#064e3b] text-[#6ee7b7]',
  },
  low: {
    label: 'Low confidence',
    icon: '?',
    shell: 'border-[#f59e0b55] bg-[#2d2108]',
    badge: 'bg-[#451a03] text-[#fbbf24]',
  },
} as const

interface ConfidenceSignalProps {
  confidence: Confidence
  reason: string
}

export function ConfidenceSignal({ confidence, reason }: ConfidenceSignalProps) {
  const config = CONFIG[confidence]

  return (
    <aside aria-label="Agent confidence" className={`rounded-md border p-3 ${config.shell}`}>
      <div className="mb-1.5 flex items-center gap-2">
        <span aria-hidden="true" className={`rounded px-1.5 py-0.5 text-xs font-bold ${config.badge}`}>
          {config.icon}
        </span>
        <span className="text-xs font-semibold text-[#f1f5f9]">{config.label}</span>
      </div>
      <p className="text-xs text-[#cbd5e1]">{reason}</p>
      <p className="mt-1.5 text-[11px] text-[#64748b]">Confidence reflects certainty, not safety.</p>
    </aside>
  )
}
