import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const LOCAL_WEBGL_DIR = 'D:\\ElementRogueDemo\\PortfolioRelease\\Builds\\WebGL';

const MIME_MAP: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.wasm': 'application/wasm',
  '.data': 'application/octet-stream',
  '.unityweb': 'application/octet-stream',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

function serveLocalUnityWebGL(): Plugin {
  const mount = (middlewares: { use: (prefix: string, fn: (req: any, res: any, next: () => void) => void) => void }) => {
    middlewares.use('/webgl-demo', (req, res, next) => {
      if (!fs.existsSync(LOCAL_WEBGL_DIR)) return next();
      const rawUrl = (req.url || '/').split('?')[0];
      const rel = rawUrl === '/' ? 'index.html' : rawUrl.replace(/^\/+/, '');
      const fullPath = path.resolve(LOCAL_WEBGL_DIR, rel);
      if (!fullPath.startsWith(path.resolve(LOCAL_WEBGL_DIR)) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        return next();
      }
      const ext = path.extname(fullPath).toLowerCase();
      const baseExt = ext === '.gz' || ext === '.br' || ext === '.unityweb'
        ? path.extname(fullPath.slice(0, -ext.length)).toLowerCase()
        : ext;
      res.setHeader('Content-Type', MIME_MAP[baseExt] || MIME_MAP[ext] || 'application/octet-stream');
      if (fullPath.endsWith('.gz') || fullPath.endsWith('.unityweb')) {
        res.setHeader('Content-Encoding', 'gzip');
      } else if (fullPath.endsWith('.br')) {
        res.setHeader('Content-Encoding', 'br');
      }
      fs.createReadStream(fullPath).pipe(res);
    });
  };

  return {
    name: 'serve-local-unity-webgl',
    configureServer(server) {
      mount(server.middlewares);
    },
    configurePreviewServer(server) {
      mount(server.middlewares);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), serveLocalUnityWebGL()],
  server: {
    port: 5173,
    host: true,
    watch: {
      ignored: ['**/release-cn/**', '**/dist/**'],
    },
  },
});
