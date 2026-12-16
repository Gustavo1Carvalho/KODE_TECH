# Kode Tech: site institucional

React + Vite + TypeScript + Tailwind CSS + Framer Motion + lucide-react.

## Comandos

```bash
npm install        # só na primeira vez
npm run dev        # desenvolvimento: http://localhost:5173 (recarrega ao salvar)
npm run build      # gera a versão final em dist/ (já pré-renderizada)
npm run preview    # abre a versão final: http://localhost:4173
npm run prints     # tira de novo os prints dos projetos (computador e celular) com o Playwright
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Número do WhatsApp e mensagem padrão | `src/config.ts` |
| Todos os textos, serviços, passos, projetos, FAQ | `src/data/content.ts` |
| Prints dos projetos (gerados por `npm run prints`) | `public/projetos/` |
| Lista de sites que o `npm run prints` fotografa | `scripts/prints-projetos.mjs` |
| Sua foto (640x800, .webp) | `public/images/minha-foto.webp` |
| Título, descrição, Open Graph, JSON-LD | `index.html` |
| Cores e fontes | `tailwind.config.ts` |

### Adicionar um projeto

1. Inclua o site na lista `SITES` de `scripts/prints-projetos.mjs` (ex.: `{ nome: "loja-x", url: "https://..." }`).
2. Rode `npm run prints`. Ele gera `loja-x-desktop.webp`, `loja-x-desktop-720.webp` e `loja-x-celular.webp`.
3. Adicione o card em `projetos.itens` de `src/data/content.ts`, com `prints: "loja-x"`.

O `npm run prints` usa o Google Chrome instalado no computador.

## Por que o cursor "_" usa CSS e não Framer Motion

Um loop infinito no Framer Motion roda quadro a quadro no JavaScript. No
Lighthouse mobile isso derrubou a Performance de 95 para 69. Em CSS, a
animação roda no compositor do navegador e não custa nada. O restante das
animações (entrada das seções, hover, menu, FAQ, botão flutuante) usa Framer Motion.
