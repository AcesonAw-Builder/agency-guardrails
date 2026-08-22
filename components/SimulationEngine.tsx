'use client'

import { useReducer, useEffect } from 'react'
import type { SimulationState, SimulationAction, ScenarioId } from '@/lib/types'
import { SCENARIOS } from '@/lib/scenarios'
import { QuickConfirm } from './acts/QuickConfirm'
import { ReadConfirm } from './acts/ReadConfirm'
import { TypeConfirm } from './acts/TypeConfirm'
import { UndoToast } from './UndoToast'
import { TransparencyTimeline } from './TransparencyTimeline'
import { PatternGlossary } from './PatternGlossary'

const initialState: SimulationState = {
  scenario: null,
  currentAct: 1,
  actState: 'idle',
  history: [],
  phase: 'picking',
}

function simulationReducer(state: SimulationState, action: SimulationAction): SimulationState {
  switch (action.type) {
    case 'SELECT_SCENARIO':
      return {
        scenario: action.payload,
        currentAct: 1,
        actState: 'pending',
        history: [],
        phase: 'simulating',
      }

    case 'CONFIRM_ACT': {
      const { act, behavioralDetail } = action.payload
      const record = {
        actId: state.currentAct,
        agentMessage: act.agentMessage,
        outcome: 'allowed' as const,
        pattern: act.pattern,
        stakes: act.stakes,
        confidence: act.confidence,
        confidenceReason: act.confidenceReason,
        irreversible: act.irreversible,
        timestamp: new Date().toLocaleTimeString(),
        behavioralDetail,
      }
      const newHistory = [...state.history, record]
      if (state.currentAct === 3) {
        return { ...state, actState: 'confirmed', history: newHistory, phase: 'complete' }
      }
      return { ...state, actState: 'confirmed', history: newHistory }
    }

    case 'CANCEL_ACT': {
      const { act } = action.payload
      const record = {
        actId: state.currentAct,
        agentMessage: act.agentMessage,
        outcome: 'cancelled' as const,
        pattern: act.pattern,
        stakes: act.stakes,
        confidence: act.confidence,
        confidenceReason: act.confidenceReason,
        irreversible: act.irreversible,
        timestamp: new Date().toLocaleTimeString(),
        behavioralDetail: act.irreversible
          ? 'User did not complete confirmation phrase'
          : undefined,
      }
      const newHistory = [...state.history, record]
      if (state.currentAct === 3) {
        return { ...state, actState: 'cancelled', history: newHistory, phase: 'complete' }
      }
      return {
        ...state,
        currentAct: (state.currentAct + 1) as 1 | 2 | 3,
        actState: 'pending',
        history: newHistory,
      }
    }

    case 'UNDO_ACT': {
      const history = [...state.history]
      const last = history[history.length - 1]
      if (last && last.outcome === 'allowed') {
        history[history.length - 1] = {
          ...last,
          outcome: 'undone',
          behavioralDetail: 'Undo toast clicked',
        }
      }
      return { ...state, actState: 'undone', history }
    }

    case 'ADVANCE_ACT':
      if (state.currentAct === 3) {
        return { ...state, phase: 'complete' }
      }
      return {
        ...state,
        currentAct: (state.currentAct + 1) as 1 | 2 | 3,
        actState: 'pending',
      }

    default:
      return state
  }
}

interface SimulationEngineProps {
  scenarioId: ScenarioId
}

export function SimulationEngine({ scenarioId }: SimulationEngineProps) {
  const [state, dispatch] = useReducer(simulationReducer, {
    ...initialState,
    scenario: scenarioId,
    phase: 'simulating',
    actState: 'pending',
    currentAct: 1,
  })

  const scenario = SCENARIOS[scenarioId]
  const currentAct = scenario.acts[state.currentAct - 1]

  useEffect(() => {
    if (state.actState === 'undone') {
      dispatch({ type: 'ADVANCE_ACT' })
    }
  }, [state.actState])

  if (state.phase === 'complete') {
    return (
      <div className="space-y-12">
        <TransparencyTimeline history={state.history} />
        <PatternGlossary />
      </div>
    )
  }

  const showUndoToast = state.actState === 'confirmed' && !currentAct.irreversible

  return (
    <div className="space-y-4">
      {/* Act progress bar */}
      <div className="flex gap-2 mb-6">
        {([1, 2, 3] as const).map(n => (
          <div
            key={n}
            className={`flex-1 rounded-md px-3 py-2 text-center text-xs font-bold tracking-wider border ${
              state.currentAct === n
                ? n === 1
                  ? 'border-[#10b981] text-[#10b981] bg-[#064e3b22]'
                  : n === 2
                  ? 'border-[#f59e0b] text-[#f59e0b] bg-[#451a0322]'
                  : 'border-[#ef4444] text-[#ef4444] bg-[#450a0a22]'
                : 'border-[#334155] text-[#475569]'
            }`}
          >
            ACT {n}
          </div>
        ))}
      </div>

      {/* Current act — act components wired in Tasks 4-6 */}
      {state.actState === 'pending' && (
        <>
          {currentAct.pattern === 'quick-confirm' && (
            <QuickConfirm
              act={currentAct}
              scenario={scenario}
              onConfirm={() => dispatch({ type: 'CONFIRM_ACT', payload: { act: currentAct } })}
              onCancel={() => dispatch({ type: 'CANCEL_ACT', payload: { act: currentAct } })}
            />
          )}
          {currentAct.pattern === 'read-confirm' && (
            <ReadConfirm
              act={currentAct}
              scenario={scenario}
              onConfirm={(detail: string | undefined) =>
                dispatch({ type: 'CONFIRM_ACT', payload: { act: currentAct, behavioralDetail: detail } })
              }
              onCancel={() => dispatch({ type: 'CANCEL_ACT', payload: { act: currentAct } })}
            />
          )}
          {currentAct.pattern === 'type-confirm' && (
            <TypeConfirm
              act={currentAct}
              scenario={scenario}
              onConfirm={() => dispatch({ type: 'CONFIRM_ACT', payload: { act: currentAct } })}
              onCancel={() => dispatch({ type: 'CANCEL_ACT', payload: { act: currentAct } })}
            />
          )}
        </>
      )}

      {/* UndoToast — wired in Task 4 */}
      {showUndoToast && (
        <UndoToast
          onUndo={() => dispatch({ type: 'UNDO_ACT' })}
          onExpire={() => dispatch({ type: 'ADVANCE_ACT' })}
        />
      )}
    </div>
  )
}
