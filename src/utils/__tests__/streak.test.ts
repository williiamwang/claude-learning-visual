import { describe, expect, it } from 'vitest'
import type { DayProgressState } from '../progress'
import { getStreakDays } from '../progress'

describe('连续学习天数计算', () => {
  it('从当天向前连续完成时返回连续天数', () => {
    const completedStepsByDay: Record<number, DayProgressState> = {
      1: { practice: true, apply: true, reflect: true },
      2: { practice: true, apply: true, reflect: true },
      3: { practice: true, apply: true, reflect: true },
    }

    expect(getStreakDays(3, completedStepsByDay)).toBe(3)
  })

  it('遇到未完成天会中断连续计数', () => {
    const completedStepsByDay: Record<number, DayProgressState> = {
      1: { practice: true, apply: true, reflect: true },
      2: { practice: true },
      3: { practice: true, apply: true, reflect: true },
    }

    expect(getStreakDays(3, completedStepsByDay)).toBe(1)
  })
})
