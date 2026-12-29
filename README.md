# Site — Medeiros Cabral Construções

Site institucional da **Medeiros Cabral Construções Ltda - EPP** (CNPJ 42.346.978/0001-50),
João Pessoa/PB. Infraestrutura, pavimentação asfáltica, usinagem de CBUQ, drenagem,
pré-moldados de concreto e construção civil.

## Como é feito
Site estático em **Vite (MPA)**. Cada página é um HTML na raiz do repositório, registrada
em `vite.config.mjs`. Estilo em `style.css`; comportamento em `main.js` (menu, botão
flutuante) + `site.js` (código de atendimento no WhatsApp, `gclid` e evento
`whatsapp_click` para o GTM).

- Desenvolver: `npm install` e `npm run dev`
- Build: `npm run build` (gera `dist/`)

### Onde o site fica no ar (os dois funcionam)
- **Cloudflare** (raiz): `npm run deploy` (`vite build` + `npx wrangler deploy`) → `https://medeiros-cabral.ekoversobr.workers.dev`. É a hospedagem principal da agência.
- **GitHub Pages** (subpasta): publicado na branch `gh-pages` → `https://ekoversobr.github.io/medeiros-cabral/`. O build usa `DEPLOY_TARGET=pages` para pôr o base `/medeiros-cabral/`.

Para atualizar o GitHub Pages depois de uma mudança:
```
rm -rf dist && DEPLOY_TARGET=pages npm run build
cd dist && touch .nojekyll && git init -q && git checkout -b gh-pages \
  && git add -A && git commit -q -m "deploy pages" \
  && git push -f https://github.com/ekoversobr/medeiros-cabral.git gh-pages
```
(Observação: o deploy do Pages é manual porque o token atual do `gh` não tem o escopo
`workflow` para usar GitHub Actions. Com `gh auth refresh -s workflow` dá para automatizar.)

## Imagens
Fotos otimizadas ficam em `assets/`. O material bruto (enviado pelo cliente) **não** entra
neste repositório — fica em `../Clientes Eko Digital/Medeiros Cabral/`.

## Pendências
- GA4 / GTM: criar contêiner e colar o ID no `<head>` (hoje sem rastreio ativo).
- Catálogo técnico dos pré-moldados (bitolas, classes) para enriquecer as seções.
- Favicon/ícones definitivos a partir do logo.
