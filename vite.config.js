import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

// `npm run dev`       -> http://localhost:5173
// `npm run dev:quest` -> https://<your-pc-ip>:5173 (WebXR on the Quest needs HTTPS)
export default defineConfig(({ mode }) => ({
  plugins: [react(), mode === 'quest' && basicSsl()],
  server: {
    host: mode === 'quest', // expose on the local network only for the Quest
    proxy: {
      '/api': 'http://localhost:4000', // forward API calls to the backend
    },
  },
}));
