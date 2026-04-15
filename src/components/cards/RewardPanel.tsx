import Heatmap from './Heatmap'
import ProgressRing from './ProgressRing'
import type { DayProgressState } from '../../utils/progress'
import type { RewardEvent } from '../../utils/reward'

type RewardPanelProps = {
  completedCount: number
  totalCount: number
  currentDay: number
  completedStepsByDay: Record<number, DayProgressState>
  rewardEvents: RewardEvent[]
}

export default function RewardPanel({
  completedCount,
  totalCount,
  currentDay,
  completedStepsByDay,
  rewardEvents,
}: RewardPanelProps) {
  return (
    <section aria-label="成长反馈区" className="card">
      <div className="card__head">
        <h2>成长反馈</h2>
      </div>

      <p className="card__objective">今日 {completedCount}/{totalCount}</p>

      <div className="reward-grid">
        <div className="reward-block">
          <h3>进度</h3>
          <ProgressRing completed={completedCount} total={totalCount} />
        </div>

        <div className="reward-block">
          <h3>14 天</h3>
          <Heatmap currentDay={currentDay} completedStepsByDay={completedStepsByDay} />
        </div>
      </div>

      <ul className="reward-badges" aria-label="奖励事件">
        {rewardEvents.length === 0 ? <li className="reward-badge">完成「用」即可触发奖励。</li> : null}
        {rewardEvents.map((event) => (
          <li key={event.type} className="reward-badge">
            <strong>{event.title}</strong>
            <span>{event.description}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}