import { PROJECTS } from './data/projects.js'

// 페이지용 소개 문구(item)와 공통 정보(PROJECTS[id])를 합친다.
// item 쪽에 title 같은 값이 있으면 그게 우선이다.
export function withProject(item) {
  const base = PROJECTS[item.id]
  if (!base) throw new Error(`projects.js에 없는 id: ${item.id}`)
  return { ...base, ...item }
}
