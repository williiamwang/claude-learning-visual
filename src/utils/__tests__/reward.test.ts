import { describe, expect, it } from 'vitest'
import type { DayProgressState } from '../progress'
import { getRewardEvents } from '../reward'

function getEventTypes(events: ReturnType<typeof getRewardEvents>) {
  return events.map((event) => event.type)
}

describe('奖励规则', () => {
  it('完成1步触发基础奖励', () => {
    const completedStepsByDay: Record<number, DayProgressState> = {
      1: { learn: true },
    }

    const events = getRewardEvents({
      currentDay: 1,
      completedStepsByDay,
      todayCompletedCount: 1,
    })

    expect(getEventTypes(events)).toContain('basic')
  })

  it('连续3天触发阶段奖励', () => {
    const completedStepsByDay: Record<number, DayProgressState> = {
      1: { practice: true, apply: true, reflect: true },
      2: { practice: true, apply: true, reflect: true },
      3: { practice: true, apply: true, reflect: true },
    }

    const events = getRewardEvents({
      currentDay: 3,
      completedStepsByDay,
      todayCompletedCount: 3,
    })

    expect(getEventTypes(events)).toContain('milestone_3day')
  })

  it('完成当天4步触发今日达成', () => {
    const completedStepsByDay: Record<number, DayProgressState> = {
      4: { learn: true, practice: true, apply: true, reflect: true },
    }

    const events = getRewardEvents({
      currentDay: 4,
      completedStepsByDay,
      todayCompletedCount: 4,
    })

    expect(getEventTypes(events)).toContain('today_done')
  })

  it('当天0步时不触发基础奖励与今日达成', () => {
    const events = getRewardEvents({
      currentDay: 1,
      completedStepsByDay: {},
      todayCompletedCount: 0,
    })

    expect(getEventTypes(events)).not.toContain('basic')
    expect(getEventTypes(events)).not.toContain('today_done')
  })

  it('当天不足4步且未闭环时不触发今日达成', () => {
    const completedStepsByDay: Record<number, DayProgressState> = {
      5: { learn: true, practice: true, apply: true },
    }

    const events = getRewardEvents({
      currentDay: 5,
      completedStepsByDay,
      todayCompletedCount: 3,
    })

    expect(getEventTypes(events)).not.toContain('today_done')
  })

  it('连续中断时不触发3天阶段奖励', () => {
    const completedStepsByDay: Record<number, DayProgressState> = {
      1: { practice: true, apply: true, reflect: true },
      2: { practice: true },
      3: { practice: true, apply: true, reflect: true },
    }

    const events = getRewardEvents({
      currentDay: 3,
      completedStepsByDay,
      todayCompletedCount: 3,
    })

    expect(getEventTypes(events)).not.toContain('milestone_3day')
  })

  it('连续7天触发阶段奖励', () => {
    const completedStepsByDay: Record<number, DayProgressState> = {
      1: { practice: true, apply: true, reflect: true },
      2: { practice: true, apply: true, reflect: true },
      3: { practice: true, apply: true, reflect: true },
      4: { practice: true, apply: true, reflect: true },
      5: { practice: true, apply: true, reflect: true },
      6: { practice: true, apply: true, reflect: true },
      7: { practice: true, apply: true, reflect: true },
    }

    const events = getRewardEvents({
      currentDay: 7,
      completedStepsByDay,
      todayCompletedCount: 3,
    })

    expect(getEventTypes(events)).toContain('milestone_7day')
  })

  it('连续14天触发阶段奖励', () => {
    const completedStepsByDay = Array.from({ length: 14 }, (_, index) => index + 1).reduce<Record<number, DayProgressState>>(
      (acc, day) => {
        acc[day] = { practice: true, apply: true, reflect: true }
        return acc
      },
      {},
    )

    const events = getRewardEvents({
      currentDay: 14,
      completedStepsByDay,
      todayCompletedCount: 3,
    })

    expect(getEventTypes(events)).toContain('milestone_14day')
  })
})
