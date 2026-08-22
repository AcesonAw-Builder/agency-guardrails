export type ActId = 1 | 2 | 3
export type Stakes = 'low' | 'medium' | 'high'
export type Confidence = 'high' | 'low'
export type Pattern = 'quick-confirm' | 'read-confirm' | 'type-confirm'
export type Outcome = 'allowed' | 'cancelled' | 'undone'
export type ActState = 'idle' | 'pending' | 'confirmed' | 'cancelled' | 'undone'
export type Phase = 'picking' | 'simulating' | 'complete'
export type ScenarioId = 'file-agent' | 'personal-assistant'

export type Act = {
  id: ActId
  stakes: Stakes
  confidence: Confidence
  confidenceReason: string
  pattern: Pattern
  agentMessage: string
  confirmPhrase?: string  // type-confirm only
  impactPoints?: string[] // read-confirm only
  irreversible: boolean
}

export type Scenario = {
  id: ScenarioId
  label: string
  icon: string
  acts: [Act, Act, Act]
}

export type ActRecord = {
  actId: ActId
  agentMessage: string
  outcome: Outcome
  pattern: Pattern
  stakes: Stakes
  confidence: Confidence
  confidenceReason: string
  irreversible: boolean
  timestamp: string
  behavioralDetail?: string
}

export type SimulationState = {
  scenario: ScenarioId | null
  currentAct: ActId
  actState: ActState
  history: ActRecord[]
  phase: Phase
}

export type SimulationAction =
  | { type: 'SELECT_SCENARIO'; payload: ScenarioId }
  | { type: 'CONFIRM_ACT'; payload: { act: Act; behavioralDetail?: string } }
  | { type: 'CANCEL_ACT'; payload: { act: Act } }
  | { type: 'UNDO_ACT' }
  | { type: 'ADVANCE_ACT' }
