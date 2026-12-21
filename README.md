# My Little Demian

최소연의 공책 사이트 (표지 · 연구/공부 · 개인 작업실). [Vite](https://vite.dev)로 빌드합니다.

## 폴더 구조

```
index.html                 표지 페이지
study-research/index.html  연구·공부 공책
personal/index.html        개인 작업실 공책
public/og/                 공유 미리보기 이미지 (빌드 때 그대로 복사)
src/
  cover.js / study.js / personal.js   페이지별 진입점 (CSS·JS 불러오기)
  styles/base.css          세 페이지 공통 (색 변수, 모눈 배경, 폰트)
  styles/notebook.css      공책 두 권 공통 (탭, 종이 카드, 프로젝트 카드, 버튼)
  styles/cover.css         표지 전용
  styles/study.css         연구·공부 전용 (파란 톤, CV 표)
  styles/personal.css      개인 작업실 전용 (주황 톤, 브이로그 카드)
  scripts/notebook.js      탭 전환 · 이메일 복사 · 준비 중 안내
```

내용(글, 링크, 카드)은 각 `index.html`에서, 색과 모양은 `src/styles/`에서 고치면 됩니다.

HTML에서 쓰는 동작 속성:

- `data-tab="lab"` 클릭하면 `#view-lab` 탭으로 전환
- `data-placeholder="안내 문구"` 아직 연결 안 된 링크, 클릭하면 안내 문구 표시
- `data-copy="메일주소"` 클릭하면 클립보드에 복사

## 로컬에서 실행

```bash
npm install
npm run dev      # http://localhost:5173 에서 미리보기 (저장하면 바로 반영)
npm run build    # dist/ 에 배포용 파일 생성
npm run preview  # 빌드 결과 미리보기
```

## 배포

- **Vercel**: 저장소를 Vercel에 연결하면 `vercel.json` 설정대로 main에 push할 때마다 자동 배포됩니다.
- **GitHub Pages**: `.github/workflows/deploy-pages.yml`이 main에 push할 때마다 빌드해서 올립니다.
  저장소 Settings → Pages → Source를 **GitHub Actions**로 설정해야 합니다.

새 페이지를 추가하면 `vite.config.js`의 `input`에 한 줄 추가하세요.
