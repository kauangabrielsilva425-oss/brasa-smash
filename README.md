# site-base-elite

Base reutilizável (Vite + React + TypeScript estrito) para criar novos sites em minutos, sem nicho fixo e sem botão de WhatsApp.

## Como adaptar para um novo site
1. Duplique esta pasta e rode `npm install`.
2. Edite **apenas** `src/config/siteConfig.ts`:
   - `activePreset`: `'noturno'` | `'pomar'` | `'ostrel'`
   - `showPresetSwitcher`: mude para `false` antes de entregar ao cliente final.
   - `hero.frame.imageUrl`: cole o caminho/URL da imagem real (deixando vazio, exibe a composição editorial padrão).
   - Troque marca, links, títulos, cartões, lista tabular, manifesto e etapas.
3. Rode `npm run build` para gerar a pasta `dist/` pronta para publicação (`sourcemap: false`).

## Comandos
- `npm run dev` — servidor local
- `npm run typecheck` — checagem estrita de TypeScript
- `npm run build` — build de produção
