import { describe, expect, it } from 'vitest'
import { SCENARIOS } from '@/lib/scenarios'

describe('scenario confidence data', () => {
  it('gives every action a binary confidence and explanation', () => {
    const acts = Object.values(SCENARIOS).flatMap(scenario => scenario.acts)

    expect(acts).toHaveLength(6)
    for (const act of acts) {
      expect(['high', 'low']).toContain(act.confidence)
      expect(act.confidenceReason.trim().length).toBeGreaterThan(12)
    }
  })

  it('keeps confidence independent from stakes', () => {
    const acts = Object.values(SCENARIOS).flatMap(scenario => scenario.acts)

    expect(acts).toEqual(expect.arrayContaining([
      expect.objectContaining({ stakes: 'low', confidence: 'high' }),
      expect.objectContaining({ stakes: 'medium', confidence: 'low' }),
      expect.objectContaining({ stakes: 'high', confidence: 'low' }),
    ]))
  })
})
