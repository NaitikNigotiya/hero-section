import { defineConfig } from 'vite';
import reactPlugin from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';
import fs from 'fs';
import { pathToFileURL } from 'url';

/**
 * Vite plugin for local serverless function execution.
 * Intercepts /api/* requests during local `npm run dev` and executes
 * the matching ES module handler in ./api/*.js.
 */
function localApiDevPlugin() {
  return {
    name: 'local-api-dev-plugin',
    configureServer(server: any) {
      server.middlewares.use(async (req: any, res: any, next: any) => {
        if (!req.url || !req.url.startsWith('/api/')) {
          return next();
        }

        try {
          const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
          let routeName = urlObj.pathname.replace(/^\/api\//, '').replace(/\.js$/, '');
          if (!routeName) return next();

          // Locate API file in ./api/
          const apiFilePath = path.resolve(__dirname, `api/${routeName}.js`);
          if (!fs.existsSync(apiFilePath)) {
            return next();
          }

          // Parse query parameters
          const query = Object.fromEntries(urlObj.searchParams.entries());

          // Populate process.env from .env if needed
          const envPath = path.resolve(__dirname, '.env');
          if (fs.existsSync(envPath)) {
            const envContent = fs.readFileSync(envPath, 'utf8');
            envContent.split('\n').forEach((line) => {
              const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
              if (match) {
                const key = match[1];
                let value = match[2] || '';
                if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
                process.env[key] = value.trim();
              }
            });
          }

          // Construct Vercel-compatible res wrapper
          const vercelRes = Object.assign(res, {
            status(code: number) {
              res.statusCode = code;
              return vercelRes;
            },
            json(data: any) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(data));
              return vercelRes;
            },
            send(data: any) {
              if (typeof data === 'object') {
                return vercelRes.json(data);
              }
              res.end(data);
              return vercelRes;
            },
          });

          const vercelReq = Object.assign(req, {
            query,
            body: req.body || {},
          });

          // Dynamically import ES Module handler
          const fileUrl = pathToFileURL(apiFilePath).href;
          const handlerModule = await import(`${fileUrl}?t=${Date.now()}`);
          const handler = handlerModule.default || handlerModule.handler;

          if (typeof handler === 'function') {
            await handler(vercelReq, vercelRes);
          } else {
            next();
          }
        } catch (err: any) {
          console.error(`[Local API Dev Error] ${req.url}:`, err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Internal API Handler Error', details: err?.message }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [
    reactPlugin(),
    localApiDevPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'character.png'],
      manifest: {
        name: 'CyberZone Gaming Cafe',
        short_name: 'CyberZone',
        description: 'CyberZone Gaming Cafe — Game Beyond Reality. Next-gen gaming lounge, esports arena & tactical hub.',
        theme_color: '#0A0A0F',
        background_color: '#0A0A0F',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
