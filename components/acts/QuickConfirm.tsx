import { ConfidenceSignal } from '@/components/ConfidenceSignal'
import type { Act, Scenario } from '@/lib/types'

interface QuickConfirmProps {
  act: Act
  scenario: Scenario
  onConfirm: () => void
  onCancel: () => void
}

export function QuickConfirm({ act, scenario, onConfirm, onCancel }: QuickConfirmProps) {
  return (
    <div className="bg-[#1e293b] border border-[#334155] rounded-xl p-4 max-w-md">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-7 h-7 bg-[#1e40af] rounded-md flex items-center justify-center text-sm flex-shrink-0">
          🤖
        </div>
        <div>
          <div className="text-[#f1f5f9] text-sm font-semibold">{scenario.label}</div>
          <div className="text-[#64748b] text-xs">wants to make a change</div>
        </div>
      </div>

      <div className="bg-[#0f172a] rounded-md px-3 py-2.5 mb-4">
        <p className="text-[#94a3b8] text-sm">&ldquo;{act.agentMessage}&rdquo;</p>
      </div>

      <div className="mb-3">
        <ConfidenceSignal confidence={act.confidence} reason={act.confidenceReason} />
      </div>

      <div className="flex gap-2">
        <button
          onClick={onConfirm}
          className="flex-1 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-md py-2 text-sm font-medium transition-colors cursor-pointer"
        >
          Allow
        </button>
        <button
          onClick={onCancel}
          className="flex-1 bg-[#1e293b] hover:bg-[#334155] text-[#94a3b8] border border-[#334155] rounded-md py-2 text-sm transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>
    </div>
  )
}
