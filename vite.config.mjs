import { defineConfig } from 'vite';

export default defineConfig({
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: [
        'index.html',
        '404.html',
      ],
    },
  },
});
