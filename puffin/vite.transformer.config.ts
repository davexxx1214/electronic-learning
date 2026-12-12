import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import fs from 'node:fs';

/**
 * 变压器保护装置定值检验 · 独立单页构建配置
 * 输出目录：dist-transformer/（入口自动重命名为 index.html，不含大厅与其他实验模块）
 */
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'rename-transformer-html',
      closeBundle() {
        const outDir = path.resolve(__dirname, 'dist-transformer');
        const srcHtml = path.join(outDir, 'transformer.html');
        const dstHtml = path.join(outDir, 'index.html');
        if (fs.existsSync(srcHtml)) {
          fs.renameSync(srcHtml, dstHtml);
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist-transformer',
    emptyOutDir: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      input: path.resolve(__dirname, 'transformer.html'),
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
