import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // 如果需要代理API请求（避免CORS）
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
});