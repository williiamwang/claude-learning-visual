import type { ReactNode } from 'react'

type HeaderProps = {
  title: string
  dateLabel: string
  streakDays: number
  switchers: ReactNode
}

export default function Header({ title, dateLabel, streakDays, switchers }: HeaderProps) {
  return (
    <header aria-label="标题区" className="hero-header">
      <div className="hero-header__content">
        <div className="hero-header__top">
          <p className="hero-header__eyebrow">Claude Code 学习实验室</p>
        </div>
        <h1>{title}</h1>
        <p className="hero-header__subtitle">今天就让 Claude Code 帮你解决一个真实问题，从 14 天实战开始。</p>
        <div className="hero-header__chips">
          <span className="hero-chip">
            <span className="hero-chip__icon">📅</span>
            {dateLabel}
          </span>
          <span className="hero-chip">
            <span className="hero-chip__icon">🔥</span>
            连续 {streakDays} 天
          </span>
        </div>
        <div className="hero-header__switchers" aria-label="切换入口占位">
          {switchers}
        </div>
      </div>
    </header>
  )
}