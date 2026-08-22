'use client'

import { useState } from 'react'
import { ConfidenceSignal } from '@/components/ConfidenceSignal'
import type { Act, Scenario } from '@/lib/types'

interface TypeConfirmProps {
  act: Act
  scenario: Scenario
  onConfirm: () => void
  onCancel: () => void
}

export function TypeConfirm({ act, scenario, onConfirm, onCancel }: TypeConfirmProps) {
  const [input, setInput] = useState('')
  const phrase = act.confirmPhrase ?? 'confirm'
  const isMatch = input === phrase

  return (
    <div
      className="bg-[#1e293b] border border-[#ef4444] rounded-xl p-4 max-w-md"
      style={{ boxShadow: '0 0 20px rgba(239,68,68,0.12)' }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-7 h-7 bg-[#7f1d1d] rounded-md flex items-center justify-center text-sm flex-shrink-0">
          ⚠️
        </div>
        <div>
          <div className="text-[#fca5a5] text-sm font-semibold">Irreversible action</div>
          <div className="text-[#ef4444] text-xs">{scenario.label} wants to act permanently</div>
        </div>
      </div>

      <div className="bg-[#0f172a] rounded-md px-3 py-2.5 mb-3">
        <p className="text-[#94a3b8] text-sm">&ldquo;{act.agentMessage}&rdquo;</p>
        <p className="text-[#ef4444] text-xs mt-1.5">⚠ This cannot be undone</p>
      </div>

      <div className="mb-3">
        <ConfidenceSignal confidence={act.confidence} reason={act.confidenceReason} />
      </div>

      <div className="mb-4">
        <p className="text-[#94a3b8] text-xs mb-2">
          Type{' '}
          <code className="text-[#fca5a5] bg-[#0f172a] px-1.5 py-0.5 rounded font-mono text-xs">
            {phrase}
          </code>{' '}
          to continue
        </p>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type here..."
          className="w-full bg-[#0f172a] border border-[#334155] focus:border-[#ef4444] rounded-md px-3 py-2 text-[#f1f5f9] text-sm placeholder:text-[#475569] outline-none transition-colors"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={onConfirm}
          disabled={!isMatch}
          className={`flex-1 rounded-md py-2 text-sm font-medium border transition-colors ${
            isMatch
              ? 'bg-[#7f1d1d] hover:bg-[#991b1b] text-[#fca5a5] border-[#ef4444] cursor-pointer'
              : 'bg-[#7f1d1d] text-[#fca5a5] border-[#ef4444] opacity-40 cursor-not-allowed'
          }`}
        >
          {phrase.charAt(0).toUpperCase() + phrase.slice(1)}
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
