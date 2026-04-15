type ProgressRingProps = {
  completed: number
  total: number
  label?: string
}

export default function ProgressRing({ completed, total, label = '今日进度' }: ProgressRingProps) {
  const safeTotal = total <= 0 ? 1 : total
  const percent = Math.round((completed / safeTotal) * 100)

  return (
    <div className="progress-ring" role="img" aria-label={`${label}${percent}%`}>
      <div className="progress-ring__track">
        <div className="progress-ring__fill" style={{ width: `${percent}%` }} />
      </div>
      <p className="progress-ring__text">{percent}%</p>
    </div>
  )
}
