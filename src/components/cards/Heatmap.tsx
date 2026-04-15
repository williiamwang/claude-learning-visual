import { isDayCompleted, type DayProgressState } from '../../utils/progress'

type HeatmapProps = {
  currentDay: number
  completedStepsByDay: Record<number, DayProgressState>
}

type CellStatus = 'future' | 'missed' | 'active' | 'done'

function getCellStatus(day: number, currentDay: number, completedStepsByDay: Record<number, DayProgressState>): CellStatus {
  const dayState = completedStepsByDay[day]
  if (isDayCompleted(dayState)) {
    return 'done'
  }

  if (day > currentDay) {
    return 'future'
  }

  if (day === currentDay) {
    return 'active'
  }

  return 'missed'
}

const cellStatusLabel: Record<CellStatus, string> = {
  done: '已完成',
  active: '进行中',
  missed: '未完成',
  future: '未开始',
}

export default function Heatmap({ currentDay, completedStepsByDay }: HeatmapProps) {
  const days = Array.from({ length: 14 }, (_, index) => index + 1)

  return (
    <div className="heatmap" aria-label="14天进度热力图">
      {days.map((day) => {
        const status = getCellStatus(day, currentDay, completedStepsByDay)
        return <span key={day} className={`heatmap__cell heatmap__cell--${status}`} aria-label={`第${day}天 ${cellStatusLabel[status]}`} />
      })}
    </div>
  )
}
