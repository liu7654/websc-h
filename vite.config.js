import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import fs from 'fs';

const mockPlugin = () => {
  const mockDir = path.resolve(__dirname, 'src/mock');
  let outDir = 'dist';

  return {
    name: 'local-mock-plugin',
    configResolved(config) {
      outDir = config.build?.outDir || 'dist';
    },
    configureServer(server) {
      server.middlewares.use('/mock', (req, res, next) => {
        const cleanUrl = (req.url || '').split('?')[0];
        const relativePath = path.normalize(cleanUrl).replace(/^\\+|^\/+/g, '');
        const target = path.join(mockDir, relativePath);
        if (!target.startsWith(mockDir)) return next();

        fs.readFile(target, (err, data) => {
          if (err) return next();
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(data);
        });
      });
    },
    writeBundle() {
      if (!fs.existsSync(mockDir)) return;
      const distDir = path.resolve(__dirname, outDir, 'mock');
      fs.mkdirSync(distDir, { recursive: true });
      for (const file of fs.readdirSync(mockDir)) {
        fs.copyFileSync(path.join(mockDir, file), path.join(distDir, file));
      }
    }
  };
};

export default defineConfig({
  plugins: [vue(), mockPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  server: {
    port: 5173,
    open: true
  }
});
