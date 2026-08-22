import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { ConfidenceSignal } from '@/components/ConfidenceSignal'
import { QuickConfirm } from '@/components/acts/QuickConfirm'
import { ReadConfirm } from '@/components/acts/ReadConfirm'
import { TypeConfirm } from '@/components/acts/TypeConfirm'
import { SCENARIOS } from '@/lib/scenarios'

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

  it('uses an accessible text color for the mandatory certainty and safety clarification', () => {
    render(<ConfidenceSignal confidence="low" reason="A calendar conflict remains." />)

    expect(screen.getByText('Confidence reflects certainty, not safety.')).toHaveClass('text-[#94a3b8]')
  })
})

describe('confidence signal integration', () => {
  const scenario = SCENARIOS['file-agent']
  const noop = () => undefined

  it('shows confidence evidence in QuickConfirm', () => {
    render(
      <QuickConfirm act={scenario.acts[0]} scenario={scenario} onConfirm={noop} onCancel={noop} />,
    )

    const signal = within(screen.getByRole('complementary', { name: 'Agent confidence' }))
    expect(signal.getByText('High confidence')).toBeVisible()
    expect(signal.getByText('The target file exists and the new name is available.')).toBeVisible()
  })

  it('shows confidence evidence while retaining ReadConfirm impact content', () => {
    render(
      <ReadConfirm act={scenario.acts[1]} scenario={scenario} onConfirm={noop} onCancel={noop} />,
    )

    const signal = within(screen.getByRole('complementary', { name: 'Agent confidence' }))
    expect(signal.getByText('Low confidence')).toBeVisible()
    expect(signal.getByText('Three README links still point to the current file paths.')).toBeVisible()
    expect(screen.getByText('IMPACT')).toBeVisible()
    expect(screen.getByText(/12 files moved, not deleted/)).toBeVisible()
    expect(screen.getByRole('button', { name: 'Read impact above first...' })).toBeDisabled()
  })

  it('shows confidence evidence while retaining TypeConfirm safeguards', () => {
    render(
      <TypeConfirm act={scenario.acts[2]} scenario={scenario} onConfirm={noop} onCancel={noop} />,
    )

    const signal = within(screen.getByRole('complementary', { name: 'Agent confidence' }))
    expect(signal.getByText('Low confidence')).toBeVisible()
    expect(
      signal.getByText('The agent cannot verify whether another service imports these configs.'),
    ).toBeVisible()
    expect(screen.getByText('⚠ This cannot be undone')).toBeVisible()
    expect(screen.getByRole('textbox')).toBeVisible()
    expect(screen.getByRole('button', { name: 'Delete forever' })).toBeDisabled()
  })
})
