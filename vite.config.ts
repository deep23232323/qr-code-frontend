import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // `historyApiFallback` is not a Vite option directly — this should go in middleware (like with `vite-plugin-mpa`)
    // For React Router SPA fallback, use `historyApiFallback` under `server.fsServe` if needed
    // But for basic SPA behavior, use this instead:
    fs: {
      strict: false
    }
  }
});
