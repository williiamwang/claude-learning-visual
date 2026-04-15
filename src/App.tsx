import { useState, type ReactNode } from 'react'
import './App.css'
import Header from './components/layout/Header'
import Timeline from './components/layout/Timeline'
import LearnCycleCard from './components/cards/LearnCycleCard'
import RewardPanel from './components/cards/RewardPanel'
import SourceTrustCard from './components/cards/SourceTrustCard'
import { course14days } from './data/course14days'

type View = 'learn' | 'daily'
type Status = '已完成' | '进行中' | '未开始' | '未完成'

function App() {
  const [currentDay, setCurrentDay] = useState(1)
  const [view, setView] = useState<View>('learn')

  const today = course14days[currentDay - 1]
  const dateLabel = new Date().toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })
  const streakDays = 3

  const timelineItems = course14days.map((day) => ({
    day,
    status: (day.day < currentDay ? '已完成' : day.day === currentDay ? '进行中' : '未开始') as Status,
  }))

  const switchers: ReactNode = (
    <>
      <button className="switcher-btn" onClick={() => setView('learn')}>
        课程学习
      </button>
      <button className="switcher-btn" onClick={() => setView('daily')}>
        每日任务
      </button>
    </>
  )

  return (
    <>
      <Header
        title={view === 'learn' ? '14 天 Claude Code 实战' : '每日练习'}
        dateLabel={dateLabel}
        streakDays={streakDays}
        switchers={switchers}
      />
      <main>
        <div className="main-left">
          <LearnCycleCard day={today} />
        </div>
        <div className="main-right">
          <Timeline
            items={timelineItems}
            currentDay={currentDay}
            onSelectDay={(day) => setCurrentDay(day)}
          />
          <RewardPanel
            completedCount={currentDay - 1}
            totalCount={14}
            currentDay={currentDay}
            completedStepsByDay={{}}
            rewardEvents={[]}
          />
          <SourceTrustCard
            docsUrl={today.sourceMeta.docsUrl}
            courseUrl={today.sourceMeta.courseUrl}
            referenceUrl={today.sourceMeta.referenceUrl}
            targetVersion={today.sourceMeta.targetVersion}
            verifiedAt={today.sourceMeta.verifiedAt}
          />
        </div>
      </main>
    </>
  )
}

export default App