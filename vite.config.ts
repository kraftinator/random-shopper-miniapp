import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    // Allow ngrok tunnel hostnames to reach the dev server.
    allowedHosts: ['.ngrok-free.app', '.ngrok-free.dev', '.ngrok.app', '.ngrok.dev', '.ngrok.io'],
    // Dev only: forward /api/* to the Rails backend, so one ngrok tunnel serves both.
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true, // Rails dev only accepts Host: localhost
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});
