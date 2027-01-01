// 내가 만든 프로젝트 목록. 주소와 저장소는 한 곳에서만 관리한다.
// 각 페이지는 id로 골라 쓰고, 소개 문구만 페이지 분위기에 맞게 따로 적는다.
const PAGES = 'https://posot-it.github.io'
const REPO = 'https://github.com/posot-it'

export const PROJECTS = {
  hwabungi: {
    title: '화분기 작업형 시뮬',
    play: `${PAGES}/hwabungi-sim/hwabungi-sim(G)/`,
    code: `${REPO}/hwabungi-sim`,
  },
  'hwabungi-basic': {
    title: '화분기 작업형 시뮬',
    play: `${PAGES}/hwabungi-sim/hwabungi-sim/`,
    code: `${REPO}/hwabungi-sim`,
  },
  pipette: {
    title: '피펫필러 연습 페이지',
    play: `${PAGES}/hwabungi-sim/pipette/pipette.html`,
    code: `${REPO}/hwabungi-sim`,
  },
  'type-test': {
    title: '학부연구생 성향 테스트',
    play: `${PAGES}/UGRA/type-test/`,
    code: `${REPO}/UGRA`,
  },
  'lab-16week': {
    title: '학부연구생 생존 시뮬레이터',
    play: `${PAGES}/UGRA/lab-16week/`,
    code: `${REPO}/UGRA`,
  },
  'lab-escape': {
    title: '학부연구생 방탈출',
    play: `${PAGES}/UGRA/lab-escape/`,
    code: `${REPO}/UGRA`,
  },
  kakotopia: {
    title: '카코토피아 게임',
    play: `${PAGES}/kakotopia-games/`,
    code: `${REPO}/kakotopia-games`,
  },
  bungeo: {
    title: '붕어빵 굽기',
    play: `${PAGES}/game-trial/Bungeo-ppang.html`,
    code: `${REPO}/game-trial`,
  },
  peak: {
    title: 'Peak of Mountain (연구 노트 웹)',
    play: `${PAGES}/Peak-of-Mountain/`,
    code: `${REPO}/Peak-of-Mountain`,
  },
}

// 연구·공부 공책에 올리는 도구들 (Home 요약과 Lab 전체 목록이 같은 순서를 쓴다)
export const LAB_TOOLS = [
  {
    id: 'hwabungi',
    thumb: ['[SIMULATION // 01]', '화학분석기능사 작업형', '프로토콜 시뮬레이터'],
    labThumb: ['[LAB / HWABUNGI]', 'Titration & UV-Vis', 'Workflow Simulator'],
    labTitle: '화분기 작업형 시뮬레이터',
    short: '표준용액 제조부터 적정·분광광도계 측정까지 실기 순서를 웹에서 연습하는 시뮬레이션',
    long: '기구 세척, 표준용액 조제, 검량선 작성 및 미지시료 농도 산출 과정을 단계별로 구현했습니다.',
    why: '실기 작업형 순서를 책으로만 외우기 힘들어, 직접 클릭하며 손에 익히려고 구현했습니다.',
    labWhy: '실기 작업형 순서를 외우기 힘들어서, 오답 피드백이 즉시 나오는 종이 카드형 시뮬레이터를 직접 만들었습니다.',
  },
  {
    id: 'pipette',
    thumb: ['[SIMULATION // 02]', 'Pipette Filler', '조작 타이밍 연습기'],
    labThumb: ['[LAB / PIPETTE]', 'Meniscus & Valve', 'Control Trainer'],
    short: 'A·S·E 밸브 조작과 메니스커스 눈금 맞춤 감각을 익히는 인터랙티브 연습 도구',
    long: '고무 필러의 공기 배출(A), 용액 흡입(S), 배출(E) 버튼 조작과 용액 수위 변화를 시각화했습니다.',
    why: '실험실 밖에서도 정량 피펫팅의 흡입·배출 감각을 반복 연습할 수 있도록 만들었습니다.',
    labWhy: '기초 분석실험에서 용액이 필러 안으로 빨려 들어가는 실수를 줄이기 위해 연습용으로 제작했습니다.',
  },
  {
    id: 'lab-16week',
    title: '학부연구생 테스트/시뮬',
    thumb: ['[SIMULATION // 03]', 'Undergrad Lab', '상황 판단 테스트'],
    labThumb: ['[LAB / UNDERGRAD]', 'Research Lab', 'Survival & Decision Sim'],
    short: '랩 미팅, 시약 관리, 장비 트러블슈팅 등 연구실 일상을 시나리오로 체험하는 웹 게임',
    long: '실험 데이터 기록 습관, 선배·교수님과의 커뮤니케이션, 안전 수칙을 선택지 형태로 풀어낸 테스트입니다.',
    why: '연구실 생활에서 마주치는 의사결정 상황을 미리 시뮬레이션해보고자 기획했습니다.',
    labWhy: '학부연구생 진입을 준비하며 연구실 문화와 실험 태도를 재미있게 점검하고자 만들었습니다.',
  },
  {
    id: 'peak',
    thumb: ['[KNOWLEDGE GRAPH // 04]', 'Peak of Mountain', '2D Materials & CVD Archive'],
    playLabel: '사이트 열기',
    short: '2D 소재(Graphene·CNT)·CVD 공정·논문 리뷰를 위키링크와 그래프 뷰로 구조화한 디지털 가든',
    why: '전공 지식과 논문 요약을 파편화하지 않고 개념·공정 단위로 연결해 탐색하기 위해 Obsidian과 Quartz로 구축했습니다.',
  },
]

// 개인 작업실 첫 화면에 고른 대표작
export const PLAYGROUND_PICKS = [
  {
    id: 'type-test',
    title: '학부연구생 테스트/시뮬',
    thumb: ['[GAME // 01]', 'Undergrad Lab', '연구실 생존 테스트'],
    desc: '랩 미팅, 시약 관리, 교수님 질문 등 연구실 상황을 선택지로 풀어내는 웹 테스트',
    story: '대학원·연구실 생활이 궁금한 친구들과 같이 웃으면서 해보려고 만들었습니다.',
  },
  {
    id: 'hwabungi-basic',
    title: '화분기 작업형 & 피펫 시뮬',
    thumb: ['[TOOL // 02]', 'Chemistry Practical', '실기 순서 시뮬레이터'],
    desc: '종이 카드 UI로 실험 순서를 게임처럼 클릭하며 익히는 웹 시뮬레이션 모음',
    story: '시험 공부하다가 암기가 너무 안 돼서 직접 게임처럼 만들어버린 프로젝트입니다.',
  },
  {
    id: 'kakotopia',
    thumb: ['[GAME // 03]', 'Kakotopia', '웹소설 세계관 게임 모음'],
    desc: '웹소설 『카코토피아』 세계관의 작은 게임 4종 — 능력자 성향 테스트, 관제실 수습 3주, 유니밋의 하루, 훔의 하루',
    story: '좋아하는 이야기 속 세계에 직접 들어가 보고 싶어서 만든 게임 모음입니다.',
  },
  {
    id: 'bungeo',
    thumb: ['[GAME // 04]', 'Bungeo-ppang', '붕어빵 굽기'],
    desc: '타이밍 맞춰 붕어빵을 굽는 가벼운 미니 게임',
  },
]

// Games & Tests 탭의 전체 목록
export const ALL_GAMES = [
  {
    id: 'type-test',
    thumb: ['[GAME // 01]', 'Undergrad Type Test'],
    desc: '하선배가 묻는 연구실 상황 7가지로 알아보는 나의 학부연구생 유형',
  },
  {
    id: 'lab-16week',
    thumb: ['[GAME // 02]', '16-Week Lab Diary'],
    desc: '랩미팅·학회 발표·심야 실험까지 16주 48턴 랩실 일과, 마지막엔 연구자 DNA 리포트',
  },
  {
    id: 'lab-escape',
    thumb: ['[GAME // 03]', 'Lab Escape'],
    desc: '금요일 밤 11시, 연구실에서 탈출하는 방탈출 게임',
  },
  {
    id: 'kakotopia',
    thumb: ['[GAME // 04]', 'Kakotopia Games'],
    desc: '웹소설 『카코토피아』 세계관 게임 4종 (성향 테스트·관제실 3주·유니밋의 하루·훔의 하루)',
  },
  {
    id: 'bungeo',
    thumb: ['[GAME // 05]', 'Bungeo-ppang'],
    desc: '타이밍 맞춰 붕어빵을 굽는 미니 게임',
  },
  {
    id: 'hwabungi-basic',
    thumb: ['[TOOL // 06]', 'Hwabungi Simulator'],
    desc: '화학분석기사 실기 작업형(인산염 흡광광도법) 프로토콜 연습',
  },
  {
    id: 'pipette',
    title: '피펫·저울 손 연습',
    thumb: ['[TOOL // 07]', 'Pipette Trainer'],
    desc: 'A·S·E 밸브로 표선 맞추기, 전자저울로 목표 질량 맞추기 연습',
  },
]
