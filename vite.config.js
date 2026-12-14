import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `npm run dev` -> http://localhost:5173
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:4000', // forward API calls to the backend
    },
  },
});
