import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App smoke', () => {
  it('渲染标题“Claude Code 14天学习系统”', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Claude Code 14天学习系统' }),
    ).toBeInTheDocument()
  })
})
