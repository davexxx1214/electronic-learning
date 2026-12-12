import { defineConfig } from 'vitest/config';
import { loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import type { Connect } from 'vite';

// 本地开发、预览与 8145 的服务端使用相同接口。凭据不进入客户端构建。
function authPlugin(mode: string): Plugin {
  const { VITE_AUTH_USERNAME: username, VITE_AUTH_PASSWORD: password } =
    loadEnv(mode, __dirname, 'VITE_AUTH_');
  const sessions = new Map<string, number>();
  const sessionSeconds = 24 * 60 * 60;
  const middleware: Connect.NextHandleFunction = async (req, res, next) => {
    const path = req.url?.split('?')[0] || '';
    const api = path === '/api/grid-session';
    const protectedAsset = /^\/(?:replica\/)?assets\/.*\.js$/.test(path);
    if (!api && !protectedAsset) return next();
    const token = req.headers.cookie?.match(/(?:^|;\s*)grid8145=([a-f0-9]{64})(?:;|$)/)?.[1] || '';
    const remaining = Math.ceil(((sessions.get(token) || 0) - Date.now()) / 1000);
    const valid = remaining > 0;
    const finish = (status: number) => {
      res.setHeader('Cache-Control', 'no-store');
      res.statusCode = status;
      res.end();
    };
    if (protectedAsset) return valid ? next() : finish(401);
    if (req.method === 'GET') {
      if (valid) res.setHeader('X-Session-Remaining', remaining);
      return finish(valid ? 204 : 401);
    }
    if (req.headers['content-type'] !== 'application/json') return finish(415);
    const cookie = 'Path=/; HttpOnly; SameSite=Strict';
    if (req.method === 'DELETE') {
      sessions.delete(token);
      res.setHeader('Set-Cookie', 'grid8145=; Max-Age=0; ' + cookie);
      return finish(204);
    }
    if (req.method !== 'POST') return finish(405);
    if (!username || !password) return finish(503);
    let input;
    try {
      let body = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 4096) return finish(413);
      }
      input = JSON.parse(body);
    } catch {
      return finish(400);
    }
    if (input?.username !== username || input?.password !== password) return finish(401);
    for (const [id, expires] of sessions) if (expires <= Date.now()) sessions.delete(id);
    sessions.delete(token);
    const id = randomBytes(32).toString('hex');
    sessions.set(id, Date.now() + sessionSeconds * 1000);
    res.setHeader('X-Session-Remaining', sessionSeconds);
    res.setHeader('Set-Cookie', 'grid8145=' + id + '; ' + cookie);
    finish(204);
  };
  return {
    name: 'tabletop-grid-auth',
    configureServer(server) { server.middlewares.use(middleware); },
    configurePreviewServer(server) { server.middlewares.use(middleware); },
  };
}

export default defineConfig(({ mode }) => ({
  base: '/',
  envPrefix: 'PUBLIC_',
  plugins: [react(), tailwindcss(), authPlugin(mode)],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    modulePreload: { polyfill: false },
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
