import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Home from '@/app/page'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Home keyboard reachability', () => {
  it('tabs from document focus through dynamic reset and Allow controls in native order', async () => {
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: vi.fn(),
    })
    const user = userEvent.setup()
    render(<Home />)

    document.body.focus()
    expect(document.activeElement).toBe(document.body)

    const fileAgentButton = screen.getByRole('button', { name: /file agent/i })
    const personalAssistantButton = screen.getByRole('button', { name: /personal assistant/i })

    await user.tab()
    await user.tab()
    expect(document.activeElement).toBe(fileAgentButton)

    await user.keyboard('{Enter}')
    expect(screen.getByText('High confidence')).toBeVisible()
    const resetButton = screen.getByRole('button', { name: /try another scenario/i })
    const allowButton = screen.getByRole('button', { name: 'Allow' })

    await user.tab()
    expect(document.activeElement).toBe(personalAssistantButton)

    await user.tab()
    expect(document.activeElement).toBe(resetButton)

    await user.tab()
    expect(document.activeElement).toBe(allowButton)

    await user.keyboard('{Enter}')
    expect(screen.getByText('Action completed')).toBeVisible()
  })
})
