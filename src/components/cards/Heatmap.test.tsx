import { cleanup, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import Heatmap from './Heatmap'

describe('Heatmap', () => {
  beforeEach(() => {
    cleanup()
  })

  it('当天未开始时也应显示为进行中状态，而不是未来状态', () => {
    render(<Heatmap currentDay={2} completedStepsByDay={{}} />)

    expect(screen.getByLabelText('第2天 进行中')).toBeInTheDocument()
  })

  it('使用中文可访问性文案展示每一天状态', () => {
    render(
      <Heatmap
        currentDay={2}
        completedStepsByDay={{
          1: { practice: true, apply: true, reflect: true },
        }}
      />,
    )

    expect(screen.getByLabelText('第1天 已完成')).toBeInTheDocument()
    expect(screen.getByLabelText('第3天 未开始')).toBeInTheDocument()
  })
})
