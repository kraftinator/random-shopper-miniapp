import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    // Allow ngrok tunnel hostnames to reach the dev server.
    allowedHosts: ['.ngrok-free.app', '.ngrok-free.dev', '.ngrok.app', '.ngrok.dev', '.ngrok.io'],
  },
});
