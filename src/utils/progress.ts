export type LearningStep = 'learn' | 'practice' | 'apply' | 'reflect'

export type DayProgressState = Partial<Record<LearningStep, boolean>>

export function isDayCompleted(dayState?: DayProgressState): boolean {
  if (!dayState) {
    return false
  }

  return Boolean(dayState.practice && dayState.apply && dayState.reflect)
}

export function getStreakDays(currentDay: number, completedStepsByDay: Record<number, DayProgressState>): number {
  let streak = 0

  for (let day = currentDay; day >= 1; day -= 1) {
    if (isDayCompleted(completedStepsByDay[day])) {
      streak += 1
      continue
    }
    break
  }

  return streak
}
