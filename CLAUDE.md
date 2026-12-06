# CLAUDE.md

Contexto para agentes que forem continuar este projeto. Leia também `docs/CONTEXTO.md` (visão completa e projetos mostrados) e `docs/PLANO.md` (deploy, pendências e próximas ideias).

## O que é

Portfólio pessoal do Ideraldo Rui, no domínio `ideraldo.com`. Engenheiro de software backend (C#/.NET, Node/TS, Python), hoje no Itaú. Posicionamento: "Engenheiro de software com IA aplicada". O site é um palco escuro com uma nuvem de pontos 3D interativa.

## Stack e comandos

- Next.js 15 (App Router) com exportação estática (`output: "export"`). O build gera `out/`, que sobe em qualquer hospedagem estática (Hostinger, Vercel, GitHub Pages).
- TypeScript. Sem Tailwind no runtime: todo o estilo é CSS puro com tokens em `src/app/globals.css`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # gera out/
npm run lint
```

## Onde as coisas estão

- `src/content/site.ts` — todo o texto editável: `casos` (entregas nas empresas), `projetos` (projetos pessoais, com `forma`, `resultado`, `img` e `link`), `carreira`, `contato`. Mexa aqui para mudar conteúdo, não nos componentes.
- `src/content/site.en.ts`: a versão em inglês (rota `/en`), com a mesma forma (`Conteudo`) de `site.ts`. Os textos fixos da página (hero, nav, rótulos de acessibilidade) ficam em `textos` dentro de cada arquivo.
- `src/components/Home.tsx`: a página inteira, recebendo o conteúdo do idioma. `src/app/(pt)/` e `src/app/(en)/en/` são dois root layouts (por causa do `<html lang>`), ambos usando `src/components/Documento.tsx`; o 404 vem de `src/app/global-not-found.tsx`. As imagens de compartilhamento ficam em `public/`.
- `src/components/Scene.tsx` — a nuvem de pontos 3D fixa atrás do conteúdo (canvas 2D puro, sem bibliotecas). Cada seção com `data-forma` define uma forma (`esfera`, `codigo`, `robo`, `barras` com moeda, `cartas`, `folha`, `envelope`; as de texto usam o amostrador `glifo`); a rolagem desmonta e remonta os pontos entre formas, e o mouse gira o objeto e afasta os pontos. Para criar uma forma nova, adicione um gerador que devolve N pontos em [-1, 1] e registre em `GERADORES`.
- `src/components/ui.tsx` — toggle de tema e botão de copiar e-mail.
- `src/app/globals.css` — tokens (escuro é o padrão; claro via `data-theme="light"`) e todo o layout.
- `public/shots/` — capturas de tela reais dos projetos no ar.

## Direção visual

Palco escuro com um objeto 3D pontilhado que muda de forma a cada seção (referência: heros de nuvem de pontos, feitos aqui do zero). Texto na coluna esquerda, objeto à direita; no celular o objeto fica atrás do texto, apagado. Cobalto como única cor de marca, amarelo só em alguns pontos. Fontes: Schibsted Grotesk e JetBrains Mono. Cantos retos.

O site não mostra trechos de código nem diagramas de fluxo: mostra resultados (sites no ar, capturas reais). O Ideraldo explica a parte técnica em conversa.

Motion: entrada única no hero, interações abaixo de 200ms, respeitar `prefers-reduced-motion` (a cena para de girar).

## Skills de design (em `.claude/skills`)

- `design-taste-frontend` (Taste Skill): estrutura e direção visual.
- `emil-design-eng` e as skills de animação do Emil: motion e micro-interações.
- `impeccable`: auditoria final (`/impeccable critique`, `/impeccable polish`).

Use **uma por etapa**. Elas têm opiniões diferentes e brigam se carregadas juntas para gerar código ao mesmo tempo.

## Preferências do Ideraldo

- Escrever em pt-BR.
- Não usar travessão (em dash) nos textos.
- Quando faltar uma informação dele, perguntar em vez de deixar placeholder tipo `[PREENCHER]`.
