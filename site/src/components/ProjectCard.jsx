// 프로젝트 하나를 종이 카드로 보여준다.
// noteLabel: 연구 공책은 'WHY I BUILT THIS', 개인 작업실은 'STORY'
export default function ProjectCard({ project, thumb, title, desc, note, noteLabel, playLabel }) {
  return (
    <article className="project-card">
      <div className="project-thumb">
        {thumb.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </div>
      <div className="project-body">
        <h3 className="project-title">{title ?? project.title}</h3>
        <p className="project-desc">{desc}</p>
        {note && (
          <div className="why-box">
            <strong>{noteLabel}</strong>
            {note}
          </div>
        )}
        <div className="project-actions">
          <a href={project.play} target="_blank" rel="noopener" className="btn btn-play">
            {playLabel} ↗
          </a>
          {project.code && (
            <a href={project.code} target="_blank" rel="noopener" className="btn btn-outline">
              코드 보기
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
