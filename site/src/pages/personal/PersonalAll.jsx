import { Link } from 'react-router'
import PaperCard, { SectionHeader } from '../../components/PaperCard.jsx'
import ProjectCard from '../../components/ProjectCard.jsx'
import EntryList from '../../components/EntryList.jsx'
import VlogGrid from '../../components/VlogGrid.jsx'
import { PROFILE } from '../../data/profile.js'
import { PLAYGROUND_PICKS } from '../../data/projects.js'
import { POSTS, VLOGS } from '../../data/writing.js'
import { withProject } from '../../lib.js'

export default function PersonalAll() {
  return (
    <>
      <PaperCard tape>
        <div className="hero-role">SIDE PROJECTS · DEV LOG · DAILY VLOG</div>
        <h1 className="hero-title">
          비전공자이지만 재미있는 건 참지 못하고,
          <br />
          <span className="highlight">웹 게임과 일상 영상을 직접 만드는</span> 작업실입니다.
        </h1>
        <p className="hero-desc">
          일상에서 떠오른 아이디어를 Claude와 함께 웹 테스트·시뮬레이션으로 구현하고, 만드는 과정의 시행착오를 글과
          유튜브 브이로그로 기록합니다.
        </p>
        <div className="action-row">
          <a href={PROFILE.youtube} target="_blank" rel="noopener" className="btn btn-play">
            유튜브 채널 놀러가기 ↗
          </a>
          <Link to="/personal/games" className="btn btn-outline">
            만든 게임 해보기
          </Link>
        </div>
      </PaperCard>

      <PaperCard>
        <SectionHeader title="🎮 Web Games & Interactive Tests" aside="Playable" />
        <div className="project-grid">
          {PLAYGROUND_PICKS.map((item) => {
            const p = withProject(item)
            return (
              <ProjectCard
                key={p.id}
                project={p}
                thumb={p.thumb}
                desc={p.desc}
                note={p.story}
                noteLabel="STORY"
                playLabel="플레이하기"
              />
            )
          })}
        </div>
      </PaperCard>

      <PaperCard>
        <SectionHeader title="✍️ Maker Blog & Dev Logs" aside="Notes & Essays" />
        <EntryList entries={POSTS} pendingLabel="작성 중" />
      </PaperCard>

      <PaperCard>
        <SectionHeader
          title="🎬 Recent Vlogs"
          aside={
            <a href={PROFILE.youtube} target="_blank" rel="noopener" className="text-link">
              YouTube 채널 전체보기 ↗
            </a>
          }
        />
        <VlogGrid vlogs={VLOGS} />
      </PaperCard>
    </>
  )
}
