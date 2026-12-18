// 연구 노트, 제작기 글, 브이로그.
// url 이 null 인 항목은 아직 올리지 않은 글이라 "정리 중"으로 표시된다.

export const RESEARCH_NOTES = [
  {
    type: 'HUB',
    title: 'CNT Research Map: 합성 메커니즘부터 분산·소자 응용까지',
    meta: '분야 전체 구조를 조망하는 허브 노트 · 하위 개념 노트 14개 연결',
    url: null,
  },
  {
    type: 'PROCESS',
    title: 'Thermal CVD 기반 Graphene 성장에서 촉매 기판과 온도 프로파일의 역할',
    meta: 'Cu/Ni 촉매 용해도 차이 및 결정립 크기 제어 변수 정리',
    url: null,
  },
  {
    type: 'MINI REVIEW',
    title: '2D 소재 습식 전사(Wet Transfer) 공정의 PMMA 잔류물 최소화 전략',
    meta: '핵심 논문 3편 비교 요약 및 공정 개선 아이디어 노트',
    url: null,
  },
]

export const POSTS = [
  {
    tag: '제작기',
    title: '화학과 비전공자가 Claude로 시뮬레이션 웹페이지 3개 만든 과정',
    meta: "프롬프트 시행착오부터 '공책 위 종이 카드' UI 디자인을 잡기까지",
    url: null,
  },
  {
    tag: '회고',
    title: '옵시디언으로 전공 공부와 개인 일상을 분리해 기록하는 법',
    meta: 'Peak of Mountain 볼트와 개인 기록 볼트를 나눈 이유',
    url: null,
  },
]

// 영상 주소를 넣으면 카드가 그 영상으로 연결된다. 없으면 채널로 간다.
export const VLOGS = [
  {
    ep: 'EP.01',
    title: '화학과 학부생의 전공 공부 & 코딩하는 일상 브이로그',
    date: '2026. 12',
    url: null,
  },
  {
    ep: 'EP.02',
    title: '시험기간에 공부 안 하고 웹 시뮬레이션 만드는 사람',
    date: '2026. 11',
    url: null,
  },
]
