import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SimulationEngine } from '@/components/SimulationEngine'

describe('SimulationEngine confidence history', () => {
  it('preserves the displayed confidence in the completed timeline', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    const advanceSeconds = async (seconds: number) => {
      for (let second = 0; second < seconds; second += 1) {
        await act(async () => {
          await vi.advanceTimersByTimeAsync(1000)
        })
      }
    }

    try {
      render(<SimulationEngine scenarioId="file-agent" />)

      expect(screen.getByText('High confidence')).toBeVisible()
      await user.click(screen.getByRole('button', { name: 'Allow' }))
      await advanceSeconds(5)
      expect(screen.getByText('Low confidence')).toBeVisible()
      await advanceSeconds(2)
      await user.click(screen.getByRole('button', { name: "I've read this — proceed" }))
      await advanceSeconds(5)
      await user.type(screen.getByPlaceholderText('Type here...'), 'delete forever')
      await user.click(screen.getByRole('button', { name: 'Delete forever' }))

      expect(screen.getByText('Agent session complete')).toBeVisible()
      expect(screen.getByText('HIGH CONFIDENCE')).toBeVisible()
      expect(screen.getAllByText('LOW CONFIDENCE')).toHaveLength(2)
    } finally {
      vi.useRealTimers()
    }
  })
})
