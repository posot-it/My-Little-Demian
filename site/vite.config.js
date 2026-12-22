import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel에서 이 폴더(site)를 Root Directory로 잡으면 사이트 맨 앞(/)에서 열린다.
export default defineConfig({
  plugins: [react()],
})
