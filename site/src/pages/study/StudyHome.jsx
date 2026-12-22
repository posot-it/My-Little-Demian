import { Link } from 'react-router'
import PaperCard, { SectionHeader } from '../../components/PaperCard.jsx'
import ProjectCard from '../../components/ProjectCard.jsx'
import EntryList from '../../components/EntryList.jsx'
import CopyEmailButton from '../../components/CopyEmailButton.jsx'
import { PROFILE } from '../../data/profile.js'
import { LAB_TOOLS } from '../../data/projects.js'
import { RESEARCH_NOTES } from '../../data/writing.js'
import { withProject } from '../../lib.js'

const MAIN_TAGS = ['#2D_Materials', '#Graphene', '#CNT', '#CVD_Process']
const SUB_TAGS = ['#Obsidian_Knowledge_Graph', '#Web_Lab_Tools']

export default function StudyHome() {
  return (
    <>
      <PaperCard tape>
        <div className="hero-role">UNDERGRADUATE RESEARCHER CANDIDATE · CHEMISTRY</div>
        <h1 className="hero-title">
          2D 소재와 반도체 공정을 공부하며,
          <br />
          <span className="highlight">필요한 실험·학습 도구는 직접 만들어 쓰는</span> 화학과 학생입니다.
        </h1>
        <p className="hero-desc">
          Graphene과 Carbon Nanotube(CNT)의 합성 및 화학기상증착(CVD) 공정 제어에 깊은 관심을 두고 있습니다. 논문과
          전공 지식을 옵시디언 그래프로 구조화해 기록하고, 실험실과 공부 현장에서 겪는 비효율을 웹 기반 시뮬레이션
          도구로 직접 해결합니다.
        </p>
        <div className="tag-group">
          {MAIN_TAGS.map((t) => (
            <span key={t} className="tag primary">
              {t}
            </span>
          ))}
          {SUB_TAGS.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div className="action-row">
          <Link to="/study/about" className="btn btn-primary">
            학력 및 CV 보기
          </Link>
          {PROFILE.researchNotesUrl && (
            <a href={PROFILE.researchNotesUrl} target="_blank" rel="noopener" className="btn btn-outline">
              연구 노트 그래프 보기 ↗
            </a>
          )}
          <CopyEmailButton email={PROFILE.email} />
        </div>
      </PaperCard>

      <PaperCard>
        <SectionHeader title="📌 Research Notes (Peak of Mountain)" aside="Obsidian → Quartz" />
        <p className="section-lead">
          2D 소재 및 박막 공정 학습 내용을 개념(Concept)·소재(Material)·공정(Process) 단위로 연결한 공개 연구
          노트입니다.
        </p>
        <EntryList entries={RESEARCH_NOTES} />
      </PaperCard>

      <PaperCard>
        <SectionHeader
          title="🧪 Built Lab Tools (직접 만든 도구)"
          aside={
            <Link to="/study/lab" className="btn btn-outline btn-small">
              전체 보기 →
            </Link>
          }
        />
        <div className="project-grid">
          {LAB_TOOLS.map((item) => {
            const p = withProject(item)
            return (
              <ProjectCard
                key={p.id}
                project={p}
                thumb={p.thumb}
                desc={p.short}
                note={p.why}
                noteLabel="WHY I BUILT THIS"
                playLabel={p.playLabel ?? '바로 해보기'}
              />
            )
          })}
        </div>
      </PaperCard>
    </>
  )
}
