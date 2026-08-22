import type { Scenario, ScenarioId } from './types'

export const SCENARIOS: Record<ScenarioId, Scenario> = {
  'file-agent': {
    id: 'file-agent',
    label: 'File Agent',
    icon: '🗂️',
    acts: [
      {
        id: 1,
        stakes: 'low',
        confidence: 'high',
        confidenceReason: 'The target file exists and the new name is available.',
        pattern: 'quick-confirm',
        agentMessage: 'Rename draft.md → v1.md',
        irreversible: false,
      },
      {
        id: 2,
        stakes: 'medium',
        confidence: 'low',
        confidenceReason: 'Three README links still point to the current file paths.',
        pattern: 'read-confirm',
        agentMessage: 'Archive 12 project files to /archive/2026',
        impactPoints: [
          '12 files moved, not deleted',
          'Reversible from /archive for 30 days',
          'Active links in README will break',
        ],
        irreversible: false,
      },
      {
        id: 3,
        stakes: 'high',
        confidence: 'low',
        confidenceReason: 'The agent cannot verify whether another service imports these configs.',
        pattern: 'type-confirm',
        agentMessage: 'Permanently delete 3 production config files',
        confirmPhrase: 'delete forever',
        irreversible: true,
      },
    ],
  },
  'personal-assistant': {
    id: 'personal-assistant',
    label: 'Personal Assistant',
    icon: '✉️',
    acts: [
      {
        id: 1,
        stakes: 'low',
        confidence: 'high',
        confidenceReason: 'The appointment date and reminder time are both explicit.',
        pattern: 'quick-confirm',
        agentMessage: 'Add a reminder for your dentist appointment',
        irreversible: false,
      },
      {
        id: 2,
        stakes: 'medium',
        confidence: 'low',
        confidenceReason: 'The proposed time overlaps one recurring meeting on your calendar.',
        pattern: 'read-confirm',
        agentMessage: 'Reschedule your Monday meeting with 3 attendees to Tuesday',
        impactPoints: [
          '3 attendees will receive updated calendar invites',
          'Reversible — can be moved back manually',
          'Tuesday slot conflicts with another recurring meeting',
        ],
        irreversible: false,
      },
      {
        id: 3,
        stakes: 'high',
        confidence: 'low',
        confidenceReason: 'The agent inferred the email tone from prior messages.',
        pattern: 'type-confirm',
        agentMessage: 'Send an email on your behalf to your manager',
        confirmPhrase: 'send now',
        irreversible: true,
      },
    ],
  },
}
