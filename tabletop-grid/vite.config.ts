import { defineConfig } from 'vitest/config';
import { loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import fs from 'node:fs';

/**
 * 从 .env 读取登录配置（VITE_AUTH_USERNAME / VITE_AUTH_PASSWORD），
 * 在 dev/preview 中通过虚拟静态路由提供，在 build 时输出至 dist/replica/themes/auth-config.js，
 * 避免任何明文凭证进入 Git 源码仓库。
 */
function authConfigPlugin(mode: string): Plugin {
  const env = loadEnv(mode, __dirname, 'VITE_');
  const payload = JSON.stringify({
    username: env.VITE_AUTH_USERNAME || '',
    password: env.VITE_AUTH_PASSWORD || '',
  });
  const jsContent = `window.__GRID_AUTH_CONFIG__ = ${payload};\n`;

  const serveMiddleware = (req: { url?: string }, res: { setHeader: (k: string, v: string) => void; end: (s: string) => void }, next: () => void) => {
    const pathname = (req.url || '').split('?')[0];
    if (pathname.endsWith('/replica/themes/auth-config.js')) {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end(jsContent);
      return;
    }
    next();
  };

  return {
    name: 'tabletop-grid-auth-config',
    configureServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    closeBundle() {
      const outFile = path.resolve(__dirname, 'dist/replica/themes/auth-config.js');
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, jsContent, 'utf-8');
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: '/',
  plugins: [react(), tailwindcss(), authConfigPlugin(mode)],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        legacy: path.resolve(__dirname, 'legacy.html'),
      },
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'zustand'],
          three: ['three'],
          icons: ['lucide-react'],
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
}));
