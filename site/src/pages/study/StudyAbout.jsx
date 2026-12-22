import PaperCard, { SectionHeader } from '../../components/PaperCard.jsx'
import { PROFILE } from '../../data/profile.js'

export default function StudyAbout() {
  const github = PROFILE.github.replace('https://', '')

  return (
    <PaperCard>
      <SectionHeader
        title="📄 About & Curriculum Vitae"
        aside={
          PROFILE.cvPdf && (
            <a href={PROFILE.cvPdf} className="btn btn-primary btn-small" download>
              CV PDF 다운로드 ↓
            </a>
          )
        }
      />
      <table className="cv-table">
        <tbody>
          <tr>
            <th>NAME / AFFILIATION</th>
            <td>
              <strong>{PROFILE.name}</strong> · {PROFILE.school} 학부 재학 ({PROFILE.graduation})
            </td>
          </tr>
          <tr>
            <th>RESEARCH INTERESTS</th>
            <td>
              <ul className="cv-list">
                <li>
                  <strong>2D Materials & Carbon Nanomaterials:</strong> Graphene, Carbon Nanotubes (CNT)
                </li>
                <li>
                  <strong>Thin Film Process:</strong> Chemical Vapor Deposition (CVD) 성장 제어 및 전사(Transfer) 공정
                </li>
                <li>
                  <strong>Characterization:</strong> Raman Spectroscopy, SEM, AFM, UV-Vis 기반 물성 분석
                </li>
              </ul>
            </td>
          </tr>
          {PROFILE.certifications.length > 0 && (
            <tr>
              <th>CERTIFICATIONS</th>
              <td>
                <ul className="cv-list">
                  {PROFILE.certifications.map((c) => (
                    <li key={c.name}>
                      <strong>{c.name}</strong>
                      {c.status && ` (${c.status})`}
                    </li>
                  ))}
                </ul>
              </td>
            </tr>
          )}
          <tr>
            <th>TOOLS & SKILLS</th>
            <td>
              <ul className="cv-list">
                <li>
                  <strong>Knowledge Management:</strong> Obsidian (Zettelkasten 기반 연구 노트 체계 구축)
                </li>
                <li>
                  <strong>Prototyping & Data:</strong> HTML/CSS/JS, Python 기초 데이터 시각화, LLM 기반 웹 도구
                  제작
                </li>
              </ul>
            </td>
          </tr>
          <tr>
            <th>CONTACT</th>
            <td>
              <ul className="cv-list">
                <li>
                  Email: <code>{PROFILE.email}</code>
                </li>
                <li>
                  GitHub: <code>{github}</code>
                </li>
                {PROFILE.researchNotesUrl && (
                  <li>
                    Research Notes: <code>{PROFILE.researchNotesUrl}</code>
                  </li>
                )}
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </PaperCard>
  )
}
