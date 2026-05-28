'use client'

import { useState, useRef } from 'react'
import type { ScenarioId } from '@/lib/types'
import { ScenarioPicker } from '@/components/ScenarioPicker'
import { SimulationEngine } from '@/components/SimulationEngine'

export default function Home() {
  const [activeScenario, setActiveScenario] = useState<ScenarioId | null>(null)
  const simRef = useRef<HTMLDivElement>(null)

  const handleSelectScenario = (id: ScenarioId) => {
    setActiveScenario(id)
    setTimeout(() => {
      simRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  const handleReset = () => setActiveScenario(null)

  return (
    <main className="min-h-screen bg-[#0a0f1e]">

      {/* Stage 1 — Hero */}
      <section className="px-6 py-24 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-[#f1f5f9] mb-3 tracking-tight">
          Agency Guardrails
        </h1>
        <p className="text-[#64748b] text-lg mb-8">
          What happens when your AI tries to do something irreversible?
        </p>
        <button
          onClick={() => document.getElementById('scenario-picker')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-[#6366f1] hover:bg-[#4f46e5] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer"
        >
          Try a scenario →
        </button>
      </section>

      {/* Stage 2 — Scenario Picker */}
      <section
        id="scenario-picker"
        className="px-6 py-12 max-w-2xl mx-auto border-t border-[#1e293b]"
      >
        <ScenarioPicker onSelect={handleSelectScenario} />
      </section>

      {/* Stage 3 — Simulation */}
      {activeScenario && (
        <section
          ref={simRef}
          className="px-6 py-12 max-w-2xl mx-auto border-t border-[#1e293b]"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="text-[#64748b] text-xs font-semibold tracking-wider uppercase">
              Live simulation
            </div>
            <button
              onClick={handleReset}
              className="text-[#475569] hover:text-[#94a3b8] text-xs transition-colors cursor-pointer"
            >
              ← Try another scenario
            </button>
          </div>
          {/* key= forces a fresh SimulationEngine when switching scenarios */}
          <SimulationEngine key={activeScenario} scenarioId={activeScenario} />
        </section>
      )}

      {/* Footer */}
      <footer className="px-6 py-8 mt-12 border-t border-[#1e293b] max-w-2xl mx-auto">
        <p className="text-[#475569] text-xs">
          Want the control layer?{' '}
          <a
            href="https://agent-trust-dashboard.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6366f1] hover:text-[#818cf8] underline decoration-dotted transition-colors"
          >
            See the Agent Trust Dashboard →
          </a>
        </p>
      </footer>
    </main>
  )
}
