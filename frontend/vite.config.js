import { copyFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages 沒有後端路由，直接打開或重新整理內頁會找不到檔案。
// 複製一份 index.html 當 404.html，讓 React Router 接手顯示正確頁面。
const spaFallback = () => ({
  name: 'spa-fallback',
  closeBundle() {
    copyFileSync('dist/index.html', 'dist/404.html');
  },
});

// mode 為 pages 時（npm run deploy），網址會多一段 /race-registration/
export default defineConfig(({ mode }) => {
  const isPages = mode === 'pages';
  return {
    base: isPages ? '/race-registration/' : '/',
    plugins: [react(), isPages && spaFallback()],
  };
});
