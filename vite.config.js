import { readdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// 완성된 사이트를 index.html 더블클릭으로도 열 수 있게 일반 스크립트로 바꾼다
const plainScript = {
  name: 'plain-script',
  enforce: 'post',
  transformIndexHtml: {
    order: 'post',
    handler: html => html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"')
  }
};

// 넣어 둔 동물 사진 목록: { 번호: 파일 이름 }
const localPhotos = Object.fromEntries(readdirSync('public/images/animals').filter(f => /^\d+\.(jpe?g|png|webp)$/i.test(f)).map(f => [parseInt(f), f]));

export default defineConfig(({ command }) => ({
  define: { __LOCAL_PHOTOS__: JSON.stringify(localPhotos) },
  base: './',   // GitHub Pages의 하위 주소에서도 작동한다
  plugins: [vue(), command === 'build' && plainScript],
  build: {
    outDir: 'docs',   // GitHub Pages는 docs 폴더를 바로 쓸 수 있다
    minify: false,
    cssMinify: false,
    cssCodeSplit: false,
    modulePreload: false,
    rolldownOptions: {
      output: { format: 'iife', entryFileNames: 'assets/app.js', assetFileNames: 'assets/style[extname]' }
    }
  }
}));
