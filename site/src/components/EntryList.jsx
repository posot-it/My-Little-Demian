// 연구 노트·블로그 글 목록. 아직 주소가 없는 글은 링크 대신 "정리 중"으로 보인다.
export default function EntryList({ entries, pendingLabel = '정리 중' }) {
  return (
    <div className="entry-list">
      {entries.map((entry) => {
        const body = (
          <>
            <div>
              <div className="entry-title">
                <span className="entry-tag">[{entry.tag ?? entry.type}]</span>
                {entry.title}
              </div>
              <div className="entry-meta">{entry.meta}</div>
            </div>
            {entry.url ? <span className="entry-arrow">→</span> : <span className="pending">{pendingLabel}</span>}
          </>
        )

        return entry.url ? (
          <a key={entry.title} href={entry.url} target="_blank" rel="noopener" className="entry-item">
            {body}
          </a>
        ) : (
          <div key={entry.title} className="entry-item is-pending">
            {body}
          </div>
        )
      })}
    </div>
  )
}
