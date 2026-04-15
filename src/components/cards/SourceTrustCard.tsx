type SourceTrustCardProps = {
  docsUrl: string
  courseUrl: string
  referenceUrl: string
  targetVersion: string
  verifiedAt: string
}

export default function SourceTrustCard({ docsUrl, courseUrl, referenceUrl, targetVersion, verifiedAt }: SourceTrustCardProps) {
  return (
    <section aria-label="来源与可信度" className="card card--source">
      <div className="card__head">
        <h2>来源</h2>
      </div>

      <ul>
        <li><a href={docsUrl} target="_blank" rel="noopener noreferrer">官方文档</a></li>
        <li><a href={courseUrl} target="_blank" rel="noopener noreferrer">官方课程</a></li>
        <li><a href={referenceUrl} target="_blank" rel="noopener noreferrer">实战参考</a></li>
      </ul>
      <p>{targetVersion} · {verifiedAt}</p>
    </section>
  )
}