import { Link } from 'react-router'
import { PROFILE } from '../data/profile.js'

const TRACKS = [
  {
    to: '/study',
    kind: 'study',
    badge: 'NOTEBOOK VOL. 01 · ACADEMIC',
    title: '🔬 STUDY & RESEARCH',
    desc: '전공 공부와 연구 기록을 모아둔 공책입니다. 2D 소재(Graphene·CNT)·CVD 공정 노트, 실험 보조 시뮬레이션 도구, 학력 및 CV를 확인할 수 있습니다.',
    keywords: ['2D Materials & CVD', 'Obsidian Notes', '화분기·피펫 시뮬', 'CV'],
    enter: '연구·공부 공책 펼치기',
  },
  {
    to: '/personal',
    kind: 'personal',
    badge: 'NOTEBOOK VOL. 02 · PLAYGROUND',
    title: '🎨 PERSONAL PROJECT',
    desc: '직접 만든 웹 게임과 테스트, 비전공자의 개발 제작기 블로그, 그리고 개인 브이로그 유튜브 채널을 모아둔 공간입니다.',
    keywords: ['학부연구생 테스트', '미니 웹 게임', '제작기 블로그', 'YouTube Vlog'],
    enter: '개인 작업실 구경하기',
  },
]

export default function Cover() {
  return (
    <div className="page cover-page">
      <div className="container cover-container">
        <div className="notebook-meta">
          <span>INDEX // COVER PAGE</span>
          <span>UPDATED {PROFILE.year}</span>
        </div>

        <header className="paper-card tape cover-card">
          <div className="cover-kicker">CHEMISTRY UNDERGRADUATE · MAKER · VLOGGER</div>
          <h1 className="cover-name">
            {PROFILE.name} ({PROFILE.nameEn})
          </h1>
          <p className="cover-intro">
            낮에는 화학과에서 <span className="highlight">2D 소재와 반도체 공정</span>을 공부하고,
            <br />
            남는 시간에는 <span className="highlight">웹 시뮬레이션과 브이로그</span>를 만듭니다.
          </p>
          <div className="contact-strip">
            <span>{PROFILE.school}</span>
            <span>·</span>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <span>·</span>
            <a href={PROFILE.github} target="_blank" rel="noopener">
              GitHub
            </a>
          </div>
        </header>

        <main className="split-grid">
          {TRACKS.map((track) => (
            <Link key={track.to} to={track.to} className={`track-card ${track.kind}`}>
              <div>
                <span className="track-badge">{track.badge}</span>
                <h2 className="track-title">{track.title}</h2>
                <p className="track-desc">{track.desc}</p>
                <div className="track-keywords">
                  {track.keywords.map((kw) => (
                    <span key={kw} className="kw">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
              <div className="enter-btn">
                <span>{track.enter}</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </main>

        <footer className="page-footer">
          © {PROFILE.year} {PROFILE.name} · Select a notebook to explore.
        </footer>
      </div>
    </div>
  )
}
