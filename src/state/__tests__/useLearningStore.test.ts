import { describe, expect, it, beforeEach } from 'vitest'
import { useLearningStore } from '../useLearningStore'
import { isDayCompleted } from '../../utils/progress'

describe('useLearningStore 学习状态与完成判定', () => {
  beforeEach(() => {
    useLearningStore.reset()
  })

  it('仅完成 learn/practice/reflect 时 dayCompleted 为 false，补上 apply 后为 true', () => {
    const day = 1

    useLearningStore.setCurrentDay(day)
    useLearningStore.setStepCompleted(day, 'learn', true)
    useLearningStore.setStepCompleted(day, 'practice', true)
    useLearningStore.setStepCompleted(day, 'reflect', true)

    const beforeApply = useLearningStore.getState().completedStepsByDay[day]
    expect(isDayCompleted(beforeApply)).toBe(false)

    useLearningStore.setStepCompleted(day, 'apply', true)

    const afterApply = useLearningStore.getState().completedStepsByDay[day]
    expect(isDayCompleted(afterApply)).toBe(true)
  })
})
