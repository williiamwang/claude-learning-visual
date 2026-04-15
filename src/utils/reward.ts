import { getStreakDays, isDayCompleted, type DayProgressState } from './progress'

export type RewardEventType = 'basic' | 'milestone_3day' | 'milestone_7day' | 'milestone_14day' | 'today_done'

export type RewardEvent = {
  type: RewardEventType
  title: string
  description: string
}

export type RewardInput = {
  currentDay: number
  completedStepsByDay: Record<number, DayProgressState>
  todayCompletedCount: number
}

export function getRewardEvents({ currentDay, completedStepsByDay, todayCompletedCount }: RewardInput): RewardEvent[] {
  const events: RewardEvent[] = []

  if (todayCompletedCount >= 1) {
    events.push({
      type: 'basic',
      title: '基础奖励',
      description: '已完成至少1步，继续保持节奏。',
    })
  }

  const streakDays = getStreakDays(currentDay, completedStepsByDay)
  if (streakDays >= 3) {
    events.push({
      type: 'milestone_3day',
      title: '阶段奖励',
      description: '已连续3天达成关键闭环。',
    })
  }

  if (streakDays >= 7) {
    events.push({
      type: 'milestone_7day',
      title: '阶段奖励',
      description: '已连续7天达成关键闭环。',
    })
  }

  if (streakDays >= 14) {
    events.push({
      type: 'milestone_14day',
      title: '阶段奖励',
      description: '已连续14天达成关键闭环。',
    })
  }

  if (todayCompletedCount >= 4 || isDayCompleted(completedStepsByDay[currentDay])) {
    events.push({
      type: 'today_done',
      title: '今日达成',
      description: '今日4步全部完成，获得今日达成徽章。',
    })
  }

  return events
}
