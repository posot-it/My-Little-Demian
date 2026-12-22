import PaperCard, { SectionHeader } from '../../components/PaperCard.jsx'
import ProjectCard from '../../components/ProjectCard.jsx'
import { LAB_TOOLS } from '../../data/projects.js'
import { withProject } from '../../lib.js'

export default function StudyLab() {
  return (
    <PaperCard>
      <SectionHeader title="🧪 Lab / Projects Archive" aside="Interactive Web Tools" />
      <p className="section-lead">
        비전공자이지만 AI 협업과 웹 기술을 활용해 <strong>실제로 작동하는 학습·실험 보조 도구</strong>를 만듭니다. 각
        카드를 눌러 바로 실행해 볼 수 있습니다.
      </p>
      <div className="project-grid">
        {LAB_TOOLS.map((item) => {
          const p = withProject(item)
          return (
            <ProjectCard
              key={p.id}
              project={p}
              thumb={p.labThumb ?? p.thumb}
              title={p.labTitle ?? p.title}
              desc={p.long ?? p.short}
              note={p.labWhy ?? p.why}
              noteLabel="WHY I BUILT THIS"
              playLabel={p.playLabel ?? '바로 해보기'}
            />
          )
        })}
      </div>
    </PaperCard>
  )
}
