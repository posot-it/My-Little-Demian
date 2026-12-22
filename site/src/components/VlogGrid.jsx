import { PROFILE } from '../data/profile.js'

// 영상 주소가 아직 없으면 채널 첫 화면으로 보낸다.
export default function VlogGrid({ vlogs }) {
  return (
    <div className="vlog-grid">
      {vlogs.map((v) => (
        <a key={v.ep} href={v.url ?? PROFILE.youtube} target="_blank" rel="noopener" className="vlog-card">
          <div className="vlog-thumb">
            <div className="play-circle">▶</div>
            <span>[YOUTUBE VLOG {v.ep}]</span>
          </div>
          <div className="vlog-info">
            <div className="vlog-title">{v.title}</div>
            <div className="vlog-date">{v.date} · YouTube</div>
          </div>
        </a>
      ))}
    </div>
  )
}
