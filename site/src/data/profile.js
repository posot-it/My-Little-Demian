// 사이트 전체에 쓰이는 내 정보. 연락처나 소속이 바뀌면 여기만 고치면 된다.
export const PROFILE = {
  name: '최소연',
  nameEn: 'Soyeon Choi',
  school: '가천대학교 화학과',
  email: 'namoonet4@gachon.ac.kr',
  github: 'https://github.com/posot-it',
  youtube: 'https://youtube.com/@yo.u._so',
  graduation: '2027년 2월 졸업 예정',
  year: 2026,

  // 아직 없는 것들은 null 로 두면 화면에서 버튼이 숨겨진다.
  cvPdf: null, // 예: '/CV_choi-soyeon.pdf' (public 폴더에 PDF를 넣고 경로 적기)
  researchNotesUrl: null, // 연구 노트 사이트를 따로 열면 주소 적기

  // 자격증은 확실한 것만 적는다. 비어 있으면 CV 표에서 줄이 통째로 빠진다.
  // 예: { name: '화학분석기사', status: '필기 합격' }
  certifications: [],
}
