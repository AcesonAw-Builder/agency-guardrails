'use client'

import type { ScenarioId, Scenario } from '@/lib/types'
import { SCENARIOS } from '@/lib/scenarios'

interface ScenarioPickerProps {
  onSelect: (id: ScenarioId) => void
}

export function ScenarioPicker({ onSelect }: ScenarioPickerProps) {
  const scenarios = Object.values(SCENARIOS) as Scenario[]

  return (
    <div>
      <div className="text-[#64748b] text-xs font-semibold tracking-wider uppercase mb-4">
        Choose a scenario
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {scenarios.map(scenario => (
          <button
            key={scenario.id}
            onClick={() => onSelect(scenario.id)}
            className="bg-[#1e293b] hover:bg-[#243448] border border-[#334155] hover:border-[#6366f1] rounded-xl p-5 text-left transition-all cursor-pointer group"
          >
            <div className="text-2xl mb-3">{scenario.icon}</div>
            <div className="text-[#f1f5f9] text-sm font-semibold mb-1 group-hover:text-white transition-colors">
              {scenario.label}
            </div>
            <div className="text-[#64748b] text-xs">
              {scenario.id === 'file-agent'
                ? 'Rename, archive, delete files'
                : 'Reschedule, send, book on your behalf'}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
