import PaperCard, { SectionHeader } from '../../components/PaperCard.jsx'
import ProjectCard from '../../components/ProjectCard.jsx'
import { ALL_GAMES } from '../../data/projects.js'
import { withProject } from '../../lib.js'

export default function PersonalGames() {
  return (
    <PaperCard>
      <SectionHeader title="🎮 Games & Interactive Tests" aside="All Projects" />
      <p className="section-lead">
        클릭하면 바로 실행되는 웹 프로젝트들입니다. 앞으로 만드는 미니 게임과 테스트가 이곳에 계속 추가됩니다.
      </p>
      <div className="project-grid">
        {ALL_GAMES.map((item) => {
          const p = withProject(item)
          return <ProjectCard key={p.id} project={p} thumb={p.thumb} desc={p.desc} playLabel="플레이하기" />
        })}
      </div>
    </PaperCard>
  )
}
