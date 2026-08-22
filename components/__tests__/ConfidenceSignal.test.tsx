import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { ConfidenceSignal } from '@/components/ConfidenceSignal'

afterEach(cleanup)

describe('ConfidenceSignal', () => {
  it.each([
    ['high', 'High confidence', 'The target is unambiguous.'],
    ['low', 'Low confidence', 'A calendar conflict remains.'],
  ] as const)('renders %s confidence with text and reason', (confidence, label, reason) => {
    render(<ConfidenceSignal confidence={confidence} reason={reason} />)

    expect(screen.getByText(label)).toBeVisible()
    expect(screen.getByText(reason)).toBeVisible()
    expect(screen.getByText('Confidence reflects certainty, not safety.')).toBeVisible()
  })
})
