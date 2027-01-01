# My Little Demian · React 버전

저장소 맨 위에 있는 HTML 세 장(표지, 연구 공책, 개인 작업실)을 Vite + React로 다시 짠 버전이다.
기존 HTML은 그대로 두었기 때문에 GitHub Pages 주소는 지금처럼 계속 열린다.

## 실행해 보기

```bash
cd site
npm install
npm run dev      # http://localhost:5173 에서 열림
npm run build    # dist 폴더에 배포용 파일이 생김
```

## 어디를 고치면 되나

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 이름, 학교, 이메일, 유튜브, CV PDF, 자격증 | `src/data/profile.js` |
| 프로젝트 주소와 카드 문구 | `src/data/projects.js` |
| 연구 노트, 제작기 글, 브이로그 목록 | `src/data/writing.js` |
| 페이지 구성 | `src/pages/` |
| 색, 간격, 글꼴 | `src/styles/` |

`url: null` 로 둔 글은 화면에 "정리 중" / "작성 중"으로 나온다. 글을 올리면 주소만 채우면 링크가 된다.
`cvPdf`, `researchNotesUrl` 도 null 이면 버튼이 숨겨진다. 자격증 목록이 비어 있으면 CV 표에서 그 줄이 빠진다.

## 폴더 구조

```
site/
├─ index.html              브라우저가 처음 여는 파일
├─ vercel.json             /study/lab 같은 주소로 바로 들어와도 열리게 하는 설정
└─ src/
   ├─ main.jsx             React 시작점
   ├─ App.jsx              주소(/study, /personal/games …)와 페이지 연결
   ├─ data/                내용만 모아둔 파일
   ├─ components/          여러 페이지가 같이 쓰는 조각 (종이 카드, 프로젝트 카드, 탭 틀 …)
   ├─ pages/               표지, 연구 공책(study), 개인 작업실(personal)
   └─ styles/              CSS
```

## 예전 HTML과 달라진 점

- 탭이 진짜 주소를 가진다. `/study/about` 을 친구에게 보내면 바로 CV 탭이 열린다.
- 같은 프로젝트를 여러 곳에 복사해 두던 카드를 `projects.js` 한 곳에서 관리한다.
- 공책 두 권의 색 차이(파랑/주황)는 CSS 변수 몇 개(`.theme-study`, `.theme-personal`)로만 바꾼다.
- 아직 없는 링크를 누르면 뜨던 안내창(alert)을 없애고, 준비 중인 항목은 그렇게 보이게 했다.
- 예전 주소 `/study-research/` 로 들어오면 `/study` 로 보낸다.

## Vercel에 올리기

1. Vercel에서 이 저장소를 가져온다(Import).
2. Root Directory 를 `site` 로 고른다.
3. Framework 는 Vite 로 잡히고, 나머지는 그대로 두고 Deploy.
