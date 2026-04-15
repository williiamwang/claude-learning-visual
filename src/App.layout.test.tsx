import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { useLearningStore } from './state/useLearningStore'

describe('App 页面主结构', () => {
  beforeEach(() => {
    cleanup()
    useLearningStore.reset()
  })

  it('包含标题区、今日学习卡、成长反馈区、14天时间轴（14项）', () => {
    render(<App />)

    expect(screen.getByRole('banner', { name: '标题区' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '今日学习卡' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '成长反馈区' })).toBeInTheDocument()
    const timeline = screen.getByRole('region', { name: '14天时间轴' })
    expect(timeline).toBeInTheDocument()
    expect(within(timeline).getAllByRole('button')).toHaveLength(14)
  })

  it('Header 显示课程名、日期、连续学习天数与两个入口', () => {
    useLearningStore.setStepCompleted(1, 'practice', true)
    useLearningStore.setStepCompleted(1, 'apply', true)
    useLearningStore.setStepCompleted(1, 'reflect', true)
    useLearningStore.setCurrentDay(2)

    render(<App />)

    expect(screen.getByRole('heading', { name: 'Claude Code 14天学习系统' })).toBeInTheDocument()
    expect(screen.getByText(/\d{4}\/\d{1,2}\/\d{1,2}/)).toBeInTheDocument()
    expect(screen.getByText(/连续 \d+ 天/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '主题切换入口' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '浅深色入口' })).toBeInTheDocument()
    expect(screen.getByText(/主题：A 主题/)).toBeInTheDocument()
    expect(screen.getByText(/外观：浅色/)).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '来源与可信度' })).toBeInTheDocument()
  })

  it('点击学/练/用/思按钮会切换完成状态', () => {
    render(<App />)

    const learnBtn = screen.getByRole('button', { name: /学：怎么叫Claude干活/ })
    const practiceBtn = screen.getByRole('button', { name: /练：用一个具体小任务试试/ })
    const applyBtn = screen.getByRole('button', { name: /用：让它帮你改一行代码或写一句话/ })
    const reflectBtn = screen.getByRole('button', { name: /思：它帮你省了多少钱（分钟）？/ })

    fireEvent.click(learnBtn)
    fireEvent.click(practiceBtn)
    fireEvent.click(applyBtn)
    fireEvent.click(reflectBtn)

    expect(screen.getByRole('button', { name: /学：怎么叫Claude干活（已完成）/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /练：用一个具体小任务试试（已完成）/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /用：让它帮你改一行代码或写一句话（已完成）/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /思：它帮你省了多少钱（分钟）？（已完成）/ })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /学：怎么叫Claude干活（已完成）/ }))
    expect(screen.getByRole('button', { name: /学：怎么叫Claude干活$/ })).toBeInTheDocument()
  })

  it('过去天未达成时，时间轴显示"未完成"', () => {
    useLearningStore.setCurrentDay(2)
    render(<App />)

    const timeline = screen.getByRole('region', { name: '14天时间轴' })
    expect(within(timeline).getByText('Day 1 · 未完成')).toBeInTheDocument()
  })

  it('点击时间轴某天会切换当前课程', () => {
    useLearningStore.setCurrentDay(3)
    render(<App />)

    expect(screen.getByText('Day 3 · 第三天：别让它跑偏')).toBeInTheDocument()

    const day5Item = within(screen.getByRole('region', { name: '14天时间轴' })).getByText('Day 5 · 未开始')
    fireEvent.click(day5Item)

    expect(screen.getByText('Day 5 · 第五天：报错不可怕')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /学：报错是线索不是灾难/ })).toBeInTheDocument()
  })

  it('点击时间轴切换后，旧天完成状态保留', () => {
    useLearningStore.setCurrentDay(3)
    useLearningStore.setStepCompleted(3, 'learn', true)
    render(<App />)

    expect(screen.getByRole('button', { name: /学：上下文就是记忆面包（已完成）/ })).toBeInTheDocument()

    const day1Item = within(screen.getByRole('region', { name: '14天时间轴' })).getByText('Day 1 · 未完成')
    fireEvent.click(day1Item)

    expect(screen.getByText('Day 1 · 第一天：先让它帮你干活')).toBeInTheDocument()
  })
})