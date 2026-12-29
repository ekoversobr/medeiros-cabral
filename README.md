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
- Publicar: `npm run deploy` (`vite build` + `wrangler deploy`) — hospedagem Cloudflare (Worker `medeiros-cabral`)

## Imagens
Fotos otimizadas ficam em `assets/`. O material bruto (enviado pelo cliente) **não** entra
neste repositório — fica em `../Clientes Eko Digital/Medeiros Cabral/`.

## Pendências
- GA4 / GTM: criar contêiner e colar o ID no `<head>` (hoje sem rastreio ativo).
- Catálogo técnico dos pré-moldados (bitolas, classes) para enriquecer as seções.
- Favicon/ícones definitivos a partir do logo.
