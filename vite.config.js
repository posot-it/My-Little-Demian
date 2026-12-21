import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Vercel에서는 도메인 루트(/)에, GitHub Pages에서는 /My-Little-Demian/ 아래에 올라갑니다.
// GitHub Actions 배포 워크플로가 GITHUB_PAGES=true 를 넘겨줍니다.
const base = process.env.GITHUB_PAGES === 'true' ? '/My-Little-Demian/' : '/';

export default defineConfig({
  base,
  build: {
    rollupOptions: {
      // 여러 페이지(MPA) 빌드: 새 페이지를 만들면 여기에 한 줄 추가하세요.
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        study: resolve(import.meta.dirname, 'study-research/index.html'),
        personal: resolve(import.meta.dirname, 'personal/index.html'),
      },
    },
  },
});
