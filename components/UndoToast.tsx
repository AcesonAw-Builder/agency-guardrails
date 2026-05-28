'use client'

import { useEffect, useState } from 'react'

interface UndoToastProps {
  onUndo: () => void
  onExpire: () => void
}

export function UndoToast({ onUndo, onExpire }: UndoToastProps) {
  const [secondsLeft, setSecondsLeft] = useState(5)

  useEffect(() => {
    if (secondsLeft === 0) {
      onExpire()
      return
    }
    const timer = setTimeout(() => setSecondsLeft(s => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsLeft, onExpire])

  return (
    <div className="flex items-center gap-3 bg-[#1e293b] border border-[#334155] rounded-lg px-4 py-3 max-w-md animate-in slide-in-from-bottom-2 duration-300">
      <div className="flex-1">
        <span className="text-[#94a3b8] text-sm">Action completed</span>
        <span className="text-[#475569] text-xs ml-2">· undoing in {secondsLeft}s</span>
      </div>
      <button
        onClick={onUndo}
        className="text-[#6366f1] hover:text-[#818cf8] text-sm font-medium transition-colors cursor-pointer"
      >
        Undo
      </button>
    </div>
  )
}
