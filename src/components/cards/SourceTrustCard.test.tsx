import { cleanup, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { course14days } from '../../data/course14days'
import SourceTrustCard from './SourceTrustCard'

describe('SourceTrustCard 来源与可信度', () => {
  beforeEach(() => {
    cleanup()
  })

  it('渲染三个链接并显示版本信息', () => {
    const day1 = course14days[0]
    render(
      <SourceTrustCard
        docsUrl={day1.sourceMeta.docsUrl}
        courseUrl={day1.sourceMeta.courseUrl}
        referenceUrl={day1.sourceMeta.referenceUrl}
        targetVersion={day1.sourceMeta.targetVersion}
        verifiedAt={day1.sourceMeta.verifiedAt}
      />,
    )

    expect(screen.getByRole('region', { name: '来源与可信度' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '官方文档' })).toHaveAttribute('href', day1.sourceMeta.docsUrl)
    expect(screen.getByRole('link', { name: '官方课程' })).toHaveAttribute('href', day1.sourceMeta.courseUrl)
    expect(screen.getByRole('link', { name: '实战参考' })).toHaveAttribute('href', day1.sourceMeta.referenceUrl)
    expect(screen.getByText(/目标版本/)).toBeInTheDocument()
    expect(screen.getByText(/最近校验/)).toBeInTheDocument()
  })

  it('链接具有正确的安全属性', () => {
    const day1 = course14days[0]
    render(
      <SourceTrustCard
        docsUrl="https://example.com/doc"
        courseUrl="https://example.com/course"
        referenceUrl="https://example.com/ref"
        targetVersion={day1.sourceMeta.targetVersion}
        verifiedAt={day1.sourceMeta.verifiedAt}
      />,
    )

    const links = screen.getAllByRole('link')
    links.forEach((link) => {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })
})