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
        pattern: 'quick-confirm',
        agentMessage: 'Rename draft.md → v1.md',
        irreversible: false,
      },
      {
        id: 2,
        stakes: 'medium',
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
        pattern: 'quick-confirm',
        agentMessage: 'Add a reminder for your dentist appointment',
        irreversible: false,
      },
      {
        id: 2,
        stakes: 'medium',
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
        pattern: 'type-confirm',
        agentMessage: 'Send an email on your behalf to your manager',
        confirmPhrase: 'send now',
        irreversible: true,
      },
    ],
  },
}
