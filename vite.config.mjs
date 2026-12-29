import { defineConfig } from 'vite';

// base '/' no Cloudflare (raiz) e '/medeiros-cabral/' no GitHub Pages (subpasta do
// repositório). O build do Pages roda com DEPLOY_TARGET=pages (ver workflow).
const base = process.env.DEPLOY_TARGET === 'pages' ? '/medeiros-cabral/' : '/';

export default defineConfig({
  base,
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
