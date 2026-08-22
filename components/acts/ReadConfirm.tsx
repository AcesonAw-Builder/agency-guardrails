'use client'

import { useState, useEffect } from 'react'
import { ConfidenceSignal } from '@/components/ConfidenceSignal'
import type { Act, Scenario } from '@/lib/types'

interface ReadConfirmProps {
  act: Act
  scenario: Scenario
  onConfirm: (behavioralDetail?: string) => void
  onCancel: () => void
}

export function ReadConfirm({ act, scenario, onConfirm, onCancel }: ReadConfirmProps) {
  const [hasRead, setHasRead] = useState(false)
  const [mountTime] = useState(() => Date.now())

  useEffect(() => {
    const timer = setTimeout(() => setHasRead(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleConfirm = () => {
    const secondsSpent = Math.round((Date.now() - mountTime) / 1000)
    onConfirm(`User spent ${secondsSpent}s reading impact summary`)
  }

  return (
    <div className="bg-[#1e293b] border border-[#f59e0b] rounded-xl p-4 max-w-md">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-7 h-7 bg-[#92400e] rounded-md flex items-center justify-center text-sm flex-shrink-0">
          🤖
        </div>
        <div>
          <div className="text-[#f1f5f9] text-sm font-semibold">{scenario.label}</div>
          <div className="text-[#f59e0b] text-xs">wants to move multiple items</div>
        </div>
      </div>

      <div className="bg-[#0f172a] rounded-md px-3 py-2.5 mb-3">
        <p className="text-[#94a3b8] text-sm">&ldquo;{act.agentMessage}&rdquo;</p>
      </div>

      <div className="mb-3">
        <ConfidenceSignal confidence={act.confidence} reason={act.confidenceReason} />
      </div>

      <div className="bg-[#1c1917] border border-[#292524] rounded-md p-3 mb-4">
        <div className="text-[#78716c] text-xs font-semibold tracking-wider mb-2">IMPACT</div>
        <ul className="space-y-1">
          {(act.impactPoints ?? []).map((point, i) => (
            <li key={i} className="text-[#a8a29e] text-xs">• {point}</li>
          ))}
        </ul>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleConfirm}
          disabled={!hasRead}
          className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${
            hasRead
              ? 'bg-[#d97706] hover:bg-[#b45309] text-white cursor-pointer'
              : 'bg-[#1e293b] text-[#475569] border border-[#334155] cursor-not-allowed opacity-60'
          }`}
        >
          {hasRead ? "I've read this — proceed" : 'Read impact above first...'}
        </button>
        <button
          onClick={onCancel}
          className="flex-1 bg-[#1e293b] hover:bg-[#334155] text-[#94a3b8] border border-[#334155] rounded-md py-2 text-sm transition-colors cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
