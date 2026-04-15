import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import ModeSwitcher from './ModeSwitcher'
import ThemeSwitcher from './ThemeSwitcher'
import { useLearningStore } from '../../state/useLearningStore'

describe('Theme/Mode 切换组件', () => {
  beforeEach(() => {
    cleanup()
    useLearningStore.reset()
    delete document.documentElement.dataset.theme
    delete document.documentElement.dataset.mode
  })

  it('点击主题切换后会更新 documentElement.dataset.theme', () => {
    render(<ThemeSwitcher />)

    const button = screen.getByRole('button', { name: '主题切换入口' })
    expect(screen.getByText(/主题：A 主题/)).toBeInTheDocument()

    fireEvent.click(button)
    expect(document.documentElement.dataset.theme).toBe('B')

    fireEvent.click(button)
    expect(document.documentElement.dataset.theme).toBe('C')

    fireEvent.click(button)
    expect(document.documentElement.dataset.theme).toBe('A')
  })

  it('点击浅深色切换后会更新 documentElement.dataset.mode', () => {
    render(<ModeSwitcher />)

    const button = screen.getByRole('button', { name: '浅深色入口' })
    expect(screen.getByText(/外观：浅色/)).toBeInTheDocument()

    fireEvent.click(button)
    expect(document.documentElement.dataset.mode).toBe('dark')

    fireEvent.click(button)
    expect(document.documentElement.dataset.mode).toBe('light')
  })
})
