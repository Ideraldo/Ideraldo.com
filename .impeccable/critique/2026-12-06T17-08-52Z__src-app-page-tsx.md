---
target: ideraldo.com (página inicial)
total_score: 21
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 3
target_identity: "file:/home/claude/ideraldo.com/src/app/page.tsx"
target_fingerprint: "sha256:dc97e62d1df9e02fb1a88f3a8708c7a0a81420935ac9c582dfbb654b23275e7b"
target_path: /home/claude/ideraldo.com/src/app/page.tsx
timestamp: 2026-12-06T17-08-52Z
slug: src-app-page-tsx
---
⚠️ Ressalva de método: as duas avaliações rodaram em paralelo e de forma independente, mas o proxy desta sessão bloqueia o ideraldo.com, então ambas usaram o build local (`out/`, gerado depois da última edição) e as fontes caíram no fallback (Google Fonts também bloqueado). Quebras de linha e entrelinha podem diferir um pouco do site real.

## Nota de saúde do design

| # | Heurística | Nota | Problema-chave |
|---|---|---|---|
| 1 | Visibilidade do status | 2 | A nav não marca a seção ativa e nada liga a forma ao projeto. |
| 2 | Correspondência com o mundo real | 3 | pt-BR claro, mas jargão cru (single-flight, BFF, mTLS) para recrutador não técnico. |
| 3 | Controle e liberdade | 2 | Quatro mídias em loop autoplay sem pausa; reduced-motion não pausa vídeo. |
| 4 | Consistência e padrões | 2 | Vídeo tem hover de clicável mas não é link; a imagem do Estuda10 é. Proporções e domínios diferentes. |
| 5 | Prevenção de erros | 3 | Pouco a errar; o Copiar tem fallback. |
| 6 | Reconhecer em vez de lembrar | 3 | Sem índice dos 5 projetos; é preciso rolar tudo. |
| 7 | Flexibilidade e eficiência | n/a | Portfólio. |
| 8 | Estética e minimalismo | 3 | Limpo, mas a carreira é um bloco denso de 2279px. |
| 9 | Recuperação de erros | 3 | Sem estados de erro relevantes. |
| 10 | Ajuda e documentação | n/a | Portfólio. |
| **Total** | | **21/32** | **Aceitável (66%)** |

## Veredito de especificidade

**Revisão de design:** autoral pela metade. As formas por projeto (robô com sorriso, barras com cifrão, leque de cartas, colcheias) são feitas à mão e ninguém mais tem. A gramática da página, porém, é o template de portfólio de dev: nav fixa, ponto verde, nome gigante, dois botões, kicker "PROJETO 01", linha de stack em mono. E o hero usa a forma mais genérica possível, a esfera ("globo de IA"). Contra a referência faltam: objeto grande e central, tipografia nos cantos sobrepondo o objeto, anotações mono com marcador quadrado, pontos de uma cor só.

**Detector:** no código-fonte, só regex (nenhum achado). No HTML construído, 3 achados: contraste baixo do `.hint` ("Mova o mouse...", 3.7:1, precisa 4.5:1), entrelinha apertada (provável `.role` a 1.15 em duas linhas) e padding zero no `.contact-row` (fio de lista, provável falso positivo). No overlay do navegador, 10: o mesmo contraste, 2 palavras sozinhas no fim de parágrafo ("Development", "professora.") e 7 kickers acima de título. Os kickers são intencionais, mas reforçam o que a revisão chamou de gramática de template.

## Impressão geral

O que funciona de verdade é a nuvem de pontos com formas autorais. O que não funciona é que ela vive atrás do texto, legível só por uma fração da rolagem, e o primeiro contato (hero) mostra a forma mais genérica. A maior oportunidade é o retrato em pontos no centro do hero, com tipografia de pôster em volta.

## O que está funcionando

1. **Formas por projeto como metáfora autoral**, em canvas 2D puro, com troca de cor por tema e repulsão sutil do mouse. O robô se montando é o pico emocional do site.
2. **Prova concreta**: números reais nos casos, "Criei para minha mãe, que é professora", "Em uso pela banda a cada ensaio". O resultado em uma frase acima da descrição é um bom padrão.
3. **Base de acessibilidade acima da média**: skip link, foco visível, contraste do texto secundário em 6.7:1, reduced-motion na rotação, canvas com aria-hidden, sem overflow horizontal de 320 a 1440px, sem erros de JS.

## Problemas prioritários

**[P1] O hero é o momento mais fraco e o mais distante da referência.**
Por que importa: o recrutador decide em segundos e a esfera não diz nada sobre quem é o Ideraldo.
Correção: retrato em pontos (em andamento), grande e central; nome e frase nos cantos sobrepondo os pontos; 3 ou 4 anotações mono com quadrado de destaque ("São Paulo", "5 anos de backend", "hoje no Itaú"); pontos de uma cor só.
Comando: `$impeccable bolder`

**[P1] A forma só fica legível numa fração da seção, e às vezes de perfil.**
Por que importa: a nuvem é o diferencial, mas na maior parte da rolagem ela está morfando ou explodida; `</>`, folha e envelope ficam de perfil pela rotação contínua.
Correção: segurar a forma enquanto a seção cobre mais da metade da tela (janela de morph menor, por volta de 0.15h); trocar o giro contínuo por oscilação de ±0.35 rad; reforçar o contorno da folha.
Comando: `$impeccable animate`

**[P1] Os previews prometem clique e a mídia não é acessível.**
Por que importa: o vídeo acende e sobe no hover mas não abre nada; o Estuda10 abre. Vídeos sem pausa e tocando mesmo com reduced-motion. Capturas de 800px exibidas a 534px ficam borradas em tela 2x. A largura fracionária (533,594px) é a causa real da borda direita sumindo. A imagem do Estuda10 não reserva altura e mede 2px antes de carregar (salto de layout).
Correção: envolver vídeo e imagem no mesmo link; reduced-motion mostra só o poster; botão discreto de pausa; exportar a 1600px; padronizar 16:10; largura em pixel inteiro; `width`/`height` na imagem.
Comando: `$impeccable harden`

**[P2] A prova está fora de ordem.**
Por que importa: o primeiro projeto (Ideraldinho) está em construção, sem mídia nem link; as melhores métricas ("2 min para 3 s", "21 CVEs") estão em bullets cinza de 15px; o hero não diz o que ele busca nem oferece currículo.
Correção: abrir com RuiFinance ou Estuda10 e mover o Ideraldinho para o fim; promover 3 métricas a números grandes; dividir a carreira; currículo em PDF e linha de disponibilidade no hero.
Comando: `$impeccable layout`

**[P2] No celular o conceito se perde.**
Por que importa: a nuvem vira granulação atrás do parágrafo, o e-mail quebra em "co / m", o hero tem um vão de ~150px no topo, e vários alvos de toque estão abaixo de 44px (logo com 14px de altura, toggle de tema com 28px de largura, links da nav com 28px).
Correção: objeto numa faixa própria acima do título de cada seção no celular; e-mail sem quebra; hero alinhado ao topo; alvos de toque de 44px.
Comando: `$impeccable adapt`

## Bandeiras vermelhas por persona

**Jordan (primeira vez):** a esfera não diz quem ele é; "Mova o mouse. Role para desmontar." pede ação antes de dar valor; o primeiro projeto não tem nada para ver nem clicar; não sabe se ele está disponível nem para quê.

**Riley (testa os limites):** clica no vídeo com hover cobalto e nada acontece; o tema ignora `prefers-color-scheme`; o rótulo do toggle mostra o estado ("escuro") e o aria-label a ação; o loop redesenha 6200 pontos e faz `getBoundingClientRect` a cada frame mesmo parado.

**Casey (celular):** e-mail quebrado, toggle irreconhecível, tocar na mídia não faz nada, pontos atrás do texto atrapalham a leitura, alvos de toque pequenos, e as formas quase nunca ficam legíveis porque as seções encolhem.

## Observações menores

- Três cores de ponto (tinta, cobalto, amarelo) diluem o "cobalto como única cor".
- O `h1` quebra em "Ideraldo / Rui" por causa da coluna de 46%.
- Ponto verde "live" no topo é um tique de template; "em construção" em cobalto parece link.
- O botão "Abrir ..." vem antes da mídia, que é a prova.
- Dragons e Desde Quinta são telas verticais numa caixa 16:10, com muito vazio lateral.
- "Cinco anos de backend" repete o hero quase literalmente.
- `backdrop-filter` nos cards sobre o canvas é caro e quase invisível.
- Peso total cerca de 1 MB (vídeos 680 KB, JS 358 KB), aceitável.
- O Chromium já pausa vídeos mudos fora da tela sozinho; o que falta é reduced-motion e controle de pausa.

## Perguntas para pensar

1. Por que a única coisa autoral do site vive atrás do texto e não no centro?
2. Um recrutador com 8 segundos deveria ver primeiro um globo ou "tela de 2 min para 3 s" em 120px?
3. As formas poderiam ser dado e não só ilustração (as barras do RuiFinance com gastos reais anonimizados, o número real de cartas do Dragons)?
